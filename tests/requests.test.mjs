// Runs the generated code against a small stand-in for the API.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { API_BASE, ENGINES, FORMATS, n8nWorkflow } from '../src/domain/requests.js';
import { TEMPLATES, renderTemplate } from '../scripts/build-workflows.mjs';

const domains = Array.from({ length: 23 }, (_, i) => `company-${i}.com`);

async function withApi(answer, run) {
  const seen = [];
  const server = createServer(async (request, response) => {
    let body = '';
    for await (const chunk of request) body += chunk;
    seen.push({ url: request.url, key: request.headers.authorization, body: JSON.parse(body) });
    const { status, json } = answer(seen.length, seen.at(-1).body);
    response.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(json));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    await run(`http://127.0.0.1:${server.address().port}`, seen);
  } finally {
    server.close();
  }
}

const RUNNERS = { curl: ['bash', 'results.jsonl'], node: [process.execPath, 'results.json'], python: ['python3', 'results.json'] };

async function runScript(format, origin, list) {
  const folder = await mkdtemp(join(tmpdir(), 'signalcraft-'));
  const code = FORMATS[format].build({ engine: 'b2b', persona: 'general_b2b', domains: list })
    .replaceAll(API_BASE, origin).replace('<YOUR_SIGNALCRAFT_API_KEY>"', 'sc_live_test"');
  const file = join(folder, FORMATS[format].file);
  await writeFile(file, code);
  const [command, output] = RUNNERS[format];
  const result = await new Promise((resolve) => {
    execFile(command, [file], { cwd: folder, env: { ...process.env, SIGNALCRAFT_API_KEY: 'sc_live_test' } },
      (error, stdout, stderr) => resolve({ failed: Boolean(error), stdout, stderr }));
  });
  return { ...result, saved: await readFile(join(folder, output), 'utf8').catch(() => '') };
}

const ok = (_, body) => ({ status: 200, json: { results: body.domains.map((domain) => ({ domain })) } });

for (const format of Object.keys(RUNNERS)) {
  test(`${format} code sends every domain once, 10 at a time`, async () => {
    await withApi(ok, async (origin, seen) => {
      const { saved, stderr } = await runScript(format, origin, domains);
      assert.equal(stderr, '');
      assert.deepEqual(seen.map(({ body }) => body.domains.length), [10, 10, 3]);
      assert.deepEqual(seen.flatMap(({ body }) => body.domains), domains);
      assert.ok(seen.every(({ url, key, body }) =>
        url === ENGINES.b2b.path && key === 'Bearer sc_live_test' && body.targetPersona === 'general_b2b'));
      for (const domain of domains) assert.ok(saved.includes(`"${domain}"`), domain);
    });
  });

  test(`${format} code stops on 402 and keeps finished records`, async () => {
    const answer = (count, body) => (count === 1 ? ok(count, body) : { status: 402, json: { error: { code: 'insufficient_credits', message: 'x' } } });
    await withApi(answer, async (origin, seen) => {
      const { saved, stderr } = await runScript(format, origin, domains);
      assert.equal(seen.length, 2);
      assert.match(stderr, /Stopped/);
      assert.ok(saved.includes('company-9.com'));
    });
  });
}

test('a short curl request is one plain command', async () => {
  await withApi(ok, async (origin, seen) => {
    const { stdout } = await runScript('curl', origin, ['a.com', 'b.com']);
    assert.deepEqual(seen[0].body, { domains: ['a.com', 'b.com'], targetPersona: 'general_b2b' });
    assert.deepEqual(JSON.parse(stdout).results.length, 2);
  });
});

test('every format builds for both engines', () => {
  for (const engine of ['b2b', 'shopify']) {
    for (const [name, format] of Object.entries(FORMATS)) {
      const code = format.build({ engine, persona: 'x', domains: ['a.com'] });
      if (name === 'mcp' || name === 'n8n' || name === 'chain') JSON.parse(code);
      if (name !== 'chain') assert.ok(code.includes(ENGINES[engine].path) || code.includes(ENGINES[engine].actor), `${engine} ${name}`);
      assert.equal(code.includes('a.com'), format.usesList, `${engine} ${name}`);
    }
  }
});

test('n8n workflow is wired from trigger to filter', () => {
  const workflow = n8nWorkflow({ engine: 'b2b', persona: 'dev_ai_tools', domains });
  const names = workflow.nodes.map((node) => node.name);
  assert.equal(workflow.nodes[0].type, 'n8n-nodes-base.manualTrigger');
  assert.deepEqual(Object.keys(workflow.connections), names.slice(0, -1));
  names.slice(0, -1).forEach((name, index) => assert.equal(workflow.connections[name].main[0][0].node, names[index + 1]));
  const batches = new Function(workflow.nodes[1].parameters.jsCode)();
  assert.deepEqual(batches.flatMap((item) => item.json.domains), domains);
  assert.deepEqual(Object.keys(workflow.nodes[4].parameters.conditions).sort(), ['combinator', 'conditions', 'options']);
});

test('workflow files in the repository are up to date', async () => {
  for (const template of TEMPLATES) {
    assert.equal(await readFile(new URL(`../${template.file}`, import.meta.url), 'utf8'), renderTemplate(template), template.file);
  }
});

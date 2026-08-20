import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "糖类换算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "sugar_convert",
    description: "糖类换算：按参数精确计算，返回详细结果。",
    parameters: {"white_sugar_g":{"type":"number","required":true,"description":"白砂糖克数"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const white = Number(a.white_sugar_g || 0);
  const powdered = r2(white * 1.25), brown = r2(white * 1.1);
  return { output: { white_g: white, powdered_sugar_g: powdered, brown_sugar_g: brown, note: "1g白砂糖≈1.25g糖粉(密度小体积大)、≈1.1g红糖(含水分稍重)。糖粉含淀粉防结块，替代后口感略不同。" } };
})(args),
  }));
}

export { apply, inject, name };

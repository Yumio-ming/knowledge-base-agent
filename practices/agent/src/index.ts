import { baseAgent } from "./agents/base";
import "./configs";

const invoke = async () => {
  const res = await baseAgent.invoke({
    messages: [
      {
        role: "human",
        content: "我不开心",
      },
    ],
  });
  console.log(res.structuredResponse);
};

invoke();
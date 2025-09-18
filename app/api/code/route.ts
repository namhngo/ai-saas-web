import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";

import { OpenAI, ChatCompletionRequestMessage } from 'openai';

import { incrementApiLimit, checkApiLimit, } from "@/lib/api-limit";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY // This is also the default, can be omitted
  });

const instructionMessage: ChatCompletionRequestMessage = {
    role: "system",
    // content: "You are a code generator. You answer in markdown code snippets. Use code comments for explanations. Remember to explain the code"
    content:"You are a highly skilled software engineer. Your code adheres to industry best practices, including comprehensive comments and clear, maintainable structure. You provide detailed explanations for your code decisions, using markdown for code snippets and comments for explanations. You ensure your solutions are efficient, elegant, and tailored to both beginners and experienced developers to understand easily."
}

export async function POST(
  req: Request
) {
  try {
    const { userId } = auth();
    const body = await req.json();
    const { messages  } = body;

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (!openai.apiKey) {
      return new NextResponse("OpenAI API Key not configured.", { status: 500 });
    }

    if (!messages) {
        return new NextResponse("Messages are required", { status: 400 });
      }
  
      const freeTrial = await checkApiLimit();
    //   const isPro = await checkSubscription();
  
    // && !isPro
      if (!freeTrial) {
        return new NextResponse("Free trial has expired. Please upgrade to pro.", { status: 403 });
      }
  
    const response = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [instructionMessage, ...messages]
      });
      
  
    //   if (!isPro) {
        await incrementApiLimit();
    //   }
  
      return NextResponse.json(response.choices[0].message);
      
    } catch (error) {
      console.log('[CODE_ERROR]', error);
      return new NextResponse("Internal Error", { status: 500 });
    }
  };
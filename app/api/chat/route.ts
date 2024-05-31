import { OpenAIStream, StreamingTextResponse } from 'ai';
import OpenAI from 'openai';
import { z } from 'zod';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock',
});

// Define the tool for function calling
const functions = [
    {
        name: 'updateDateRange',
        description: 'Updates the date range of the financial dashboard charts.',
        parameters: {
            type: 'object',
            properties: {
                range: {
                    type: 'string',
                    enum: ['1M', '3M', '6M', '1Y', 'YTD', 'ALL'],
                    description: 'The predefined time range to display.'
                }
            },
            required: ['range'],
        },
    }
];

export async function POST(req: Request) {
    const { messages } = await req.json();

    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        // Mock a tool call response
        const mockStream = new ReadableStream({
            start(controller) {
                const chunk = JSON.stringify({
                    function_call: { name: 'updateDateRange', arguments: '{"range":"1M"}' }
                });
                controller.enqueue(new TextEncoder().encode(\`data: \${chunk}\\n\\n\`));
                controller.close();
            }
        });
        return new Response(mockStream, { headers: { 'Content-Type': 'text/event-stream' } });
    }

    const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo-0613',
        stream: true,
        messages: [
            { 
                role: 'system', 
                content: 'You are an AI financial dashboard assistant. If the user asks to change the time frame, use the updateDateRange function.' 
            },
            ...messages
        ],
        functions,
        function_call: 'auto',
    });

    const stream = OpenAIStream(response);
    return new StreamingTextResponse(stream);
}


// import { Injectable } from '@nestjs/common';
// import OpenAI from "openai";
// import * as dotenv from 'dotenv';

// dotenv.config();

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// @Injectable()
// export class AppService {
//   async respondToName(name: string): Promise<any[]> {
//     const response = await client.chat.completions.create({
//       model: "gpt-4",
//       messages: [
//         {
//           role: "system",
//           content:`You are a React UI generator. Your job is to return a JSON array that defines UI components, based on natural language descriptions.
// Each component must follow this structure:
// {
//   "type": "ComponentName",
//   "props": { ... }
// }
// Allowed components:
// 1. RMGHeader – props: { text: string, className?: string }
// 2. RMGText – props: { text: string, className?: string }
// 3. RMGInput – props: { type: "email" | "password" | "text", placeholder?: string }
// 4. RMGButton – props: { title: string }
// 5. RMGImage – props: { src: string, alt?: string }

// ❗️ Do not return JSX or HTML. Return only valid JSON array like in the example below.

// Example:
// [
//   { "type": "RMGHeader", "props": { "text": "Login Page" } },
//   { "type": "RMGInput", "props": { "type": "email", "placeholder": "Email" } },
//   { "type": "RMGInput", "props": { "type": "password", "placeholder": "Password" } },
//   { "type": "RMGButton", "props": { "title": "Submit" } }
// ]`
//           // content: `You are a component generator. Your job is to return to me TSX code according to the description you received that uses only these components:\n\n${componentsPrompt}`,
//         },
//         {
//           role: "user",
//           content: `Generate a UI layout for the following description:\n${name}`,
//         },
//       ],
      
//     });
    
//     const content = response.choices[0]?.message?.content;

//   try {
//     return JSON.parse(content || '[]'); // ← מחזיר כבר מערך
//   } catch (e) {
//     console.error('Invalid JSON from OpenAI:', content);
//     return [];
//   }
//   }
  
// }


// const componentsPrompt = `
// Below is a list of allowed React components you may use. Each component accepts props as specified.
// 1. RMGButton  
// props:  
//   - title: string (The text displayed on the button)  
//   - onClick?: () => void

// 2. RMGInput  
// props:  
//   - type: 'text' | 'email' | 'password'  
//   - placeholder?: string
//   -value?: string;
//   -onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;

// 3. RMGText  
// props:  
//   -text: string;
//   -className?: string;

// 4. RMGImage  
// props:  
//   -src: string;
//   -alt?: string;
//   -className?: string;

// 5. RMGHeader  
// props:  
//  -text: string;
//  -className?: string;
// 🔒 Do not use raw HTML elements such as div, span, button, or input.

// 🎯 Your task is to generate TSX code only, using the components above, based on the natural language description you receive.
// `;
import { Injectable } from '@nestjs/common';
import OpenAI from "openai";
import * as dotenv from 'dotenv';

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

@Injectable()
export class AppService {

  async respondToName(name: string): Promise<{ json: any[], jsx: string }> {
    const response = await client.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: `
You are a React UI generator. Return only valid JSON array describing UI components as follows:
{
  "type": "ComponentName",
  "props": { ... }
}
Allowed components:
1. RMGHeader – props: { text: string, className?: string }
2. RMGText – props: { text: string, className?: string }
3. RMGInput – props: { type: "email" | "password" | "text", placeholder?: string }
4. RMGButton – props: { title: string }
5. RMGImage – props: { src: string, alt?: string }
Return only JSON. No explanations.
        `,
        },
        {
          role: "user",
          content: `Generate a UI layout for the following description:\n${name}`,
        },
      ],
    });

    const content = response.choices[0]?.message?.content;

    try {
      const json = JSON.parse(content || '[]');
      const jsxCode = this.convertJsonToJSX(json);

      return { json, jsx: jsxCode };

    } catch (e) {
      console.error('Failed to parse JSON from OpenAI:', content);
      return { json: [], jsx: '' };
    }
  }

  private convertJsonToJSX(components: any[]): string {
    return components.map(c => {
      const propsString = Object.entries(c.props || {})
        .map(([key, value]) => `${key}="${value}"`)
        .join(' ');

      return `<${c.type} ${propsString} />`;
    }).join('\n');
  }
}

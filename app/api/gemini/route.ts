import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

// Lazy initialization pattern to prevent crashes if key is initially absent
let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiInstance && process.env.GEMINI_API_KEY) {
    try {
      aiInstance = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e) {
      console.error('Failed to initialize GoogleGenAI client:', e);
    }
  }
  return aiInstance;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, prompt, platform, industry, tone, message, history, commentText } = body;

    const ai = getGeminiClient();

    // Setup fallback responses just in case the API key is not yet configured or fails
    if (!ai) {
      return NextResponse.json({
        success: true,
        isFallback: true,
        data: getFallbackResponse(action, { platform, industry, tone, message, commentText }),
      });
    }

    let systemInstruction = "You are SocialHive AI, an autonomous social media executive and hyper-advanced AI brand mastermind. Speak in an ultra-modern, professional, direct, futuristic and helpful tech founder tone.";

    if (action === 'generatePost') {
      const gPrompt = `Create a highly engaging, viral social media post for ${platform}.
      Industry: ${industry || 'Technology'}
      Topic/Idea: ${prompt}
      Tone: ${tone || 'Witty & Professional'}

      Provide your response in raw JSON format matching this schema exactly:
      {
        "caption": "The written caption with fitting spacing",
        "hashtags": ["list", "of", "viral", "hashtags"],
        "mediaPrompt": "Detailed AI image/reel generator prompt that creates a cinematic masterpiece representing this post",
        "reelTheme": "Visual flow description for a 15-second mobile reel",
        "audienceTarget": {
          "demographics": "Age and occupational brackets",
          "interests": "Topics and themes they care about",
          "triggerWords": "Words that capture their emotional click"
        },
        "predictedEngagement": "High (8.7% CTR expected)"
      }
      Do not include any Markdown wrapping (no \`\`\`json block). Output raw JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: gPrompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          temperature: 0.9,
        },
      });

      const text = response.text || '{}';
      try {
        const parsed = JSON.parse(text.trim());
        return NextResponse.json({ success: true, data: parsed });
      } catch (e) {
        console.error("JSON parsing error on Gemini output, text was:", text);
        // Clean JSON parsing fails or has formatting issues
        const cleanJsonText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        try {
          const parsed = JSON.parse(cleanJsonText);
          return NextResponse.json({ success: true, data: parsed });
        } catch (inner) {
          return NextResponse.json({
            success: true,
            isFallback: true,
            data: getFallbackResponse('generatePost', { platform, industry, tone, prompt }),
          });
        }
      }
    }

    if (action === 'chatbot') {
      const gPrompt = `You are the digital workforce brain of SocialHive AI. Discuss strategy, automation nodes, content setups, or help schedule social postings.
      User's message: "${message}"
      ${history ? `Recent conversation context:\n${JSON.stringify(history)}` : ''}

      Give a highly intelligent, interactive, concise response (2-3 sentences max) with practical insights, futuristic vibe, and direct answers. Suggest a real-world SaaS tip. Use markdown for styling if needed.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: gPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return NextResponse.json({ success: true, text: response.text });
    }

    if (action === 'trendAnalyzer') {
      const gPrompt = `Based on the modern landscape in mid-2026, generate 3 highly authentic viral trends that are exploding on social platforms, especially TikTok, Instagram Reels, and LinkedIn. For each trend provide a 'title', 'platforms' (array), 'viralRatio' (e.g. 96%), 'conceptDescription', and an autonomous 'agentRecommendation' for how a SaaS brand can instantly capitalize on it. Response should be in JSON structure:
      [
        {"title": "...", "platforms": ["TikTok"], "viralRatio": "94%", "conceptDescription": "...", "agentRecommendation": "..."}
      ]
      No markdown, output raw JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: gPrompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          temperature: 0.85,
        },
      });

      const text = response.text || '[]';
      try {
        const parsed = JSON.parse(text.trim());
        return NextResponse.json({ success: true, data: parsed });
      } catch (e) {
        return NextResponse.json({
          success: true,
          isFallback: true,
          data: getFallbackResponse('trendAnalyzer', {}),
        });
      }
    }

    if (action === 'replyComment') {
      const gPrompt = `Draft an automated smart, charming, AI-agent reply to the following user comment left on a social media profile.
      Comment: "${commentText}"
      Platform: ${platform || 'Instagram'}
      Tone: ${tone || 'Friendly & Professional'}

      Keep the reply extremely concise (1 short sentence or phrase), captivating, maybe with an emoji, customized exactly to the comment's context. Always maintain the brand's premium value. Output as clear raw text.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: gPrompt,
        config: {
          systemInstruction,
          temperature: 0.8,
        },
      });

      return NextResponse.json({ success: true, text: response.text });
    }

    return NextResponse.json({ error: 'Unknown action parameter' }, { status: 400 });

  } catch (error: any) {
    console.error('SocialHive AI Backend Error:', error);
    return NextResponse.json({
      success: false,
      error: error.message || 'Unknown internal automation error',
    }, { status: 500 });
  }
}

// Fallback logic for when the API Key is absent so the application maintains its beautiful, fully responsive, immersive experience
function getFallbackResponse(action: string, params: any) {
  const { platform, industry, tone, prompt, commentText } = params;

  if (action === 'generatePost') {
    const mockCaptions: Record<string, string[]> = {
      Instagram: [
        `Scaling our vision to infinite loops. 🌀 Social media management isn't a task—it's an autonomous workflow. Powered by neural agents that post while you build the future. 🚀 ✨ #SocialHive #AutonomousTech`,
        `Designing the next dimension of creator scaling. Let AI coordinate, curate, and optimize your organic pipeline while you focus on genuine raw design. 🔮 ✨`
      ],
      LinkedIn: [
        `The future of organic acquisition isn't manual scheduling. It is decentralized, multi-agent frameworks coordinating across endpoints. 👩‍💻📈\n\nAt SocialHive AI, we are deploying micro-agents that analyze audience graphs in real-time, rewriting post parameters dynamically to hit 4x standard hook CTRs. Welcome to the automated talent cloud. #SaaS #SocialMediaAI #AgenticWorkforce`,
        `Proud to announce our autonomous media agent suite. Scaling digital output requires standard pipelines that integrate sentiment feedback models. Here is how your company can achieve 12x brand visibility automatically...`
      ],
      'X/Twitter': [
        `Stop scheduling. Start automating. Neural networks now curate your platform output, reply to comments, and design hyper-resonant media prompts autonomously. Absolute scale. 🧵👇`,
        `Autonomous social workflows are officially live. Zero manual input. Micro-agents tracking systemic narrative shifts & capitalising instantly. Web3 visual design matched with Apple-style UX. ⚡️`
      ]
    };

    const caps = mockCaptions[platform] || [
      `Deploying brand narrative scaling across ${platform || 'all channels'}. Automated workflows syncing feed, analytics and replies directly to custom user neural instances. 🌐 #Scale #Automation`
    ];
    const caption = caps[Math.floor(Math.random() * caps.length)];

    return {
      caption,
      hashtags: ['SocialHiveAI', 'AutonomousGrowth', 'SaaSFuture', 'AIAgents', platform ? `${platform}Growth` : 'MultiPlatform'],
      mediaPrompt: `Ultra-modern cinematic rendering of a shiny multi-layered holographic network grid, cybernetic bees surrounding an organic high-tech glass hive structure, ambient studio lighting with futuristic neon orange and dark matte purple glowing nodes, octre rendered 8K high detail.`,
      reelTheme: `Start with a 2-second glowing neon screen transition overlay. Pan down into a close-up of a holographic smartphone showing exponential graph growth. End on a high-fidelity visual of a micro-agent logo bouncing gently with synthetic synth audio accents.`,
      audienceTarget: {
        demographics: "Ages 22-45, tech founders, VC growth teams, product design directors.",
        interests: "Decentralized AI systems, clean UI kits, headless tech, automated sales channels.",
        triggerWords: "Autonomous, Scale, Leverage, Zero-friction, Visual Identity"
      },
      predictedEngagement: "Excellent (9.2% CTR predicted)"
    };
  }

  if (action === 'trendAnalyzer') {
    return [
      {
        title: "Micro-Agent Operations Showrooms",
        platforms: ["TikTok", "Instagram", "LinkedIn"],
        viralRatio: "98.4%",
        conceptDescription: "Creators are sharing short bento-box screen captures of their fully autonomous computer agents running repetitive pipelines. The mesmerizing 'ghost-in-the-shell' vibe is extremely fascinating, hitting record viewer retention.",
        agentRecommendation: "Generate a 12-second terminal clip demonstrating SocialHive agents autonomously composing post previews across X, Instagram, and LinkedIn. Attach synthwave lo-fi high-pitch beats."
      },
      {
        title: "The Minimalist Apple Glassmorphism Showcase",
        platforms: ["TikTok", "Pinterest"],
        viralRatio: "94.1%",
        conceptDescription: "Cinematic, slow-paced aesthetic macro close-ups of sleek laptops running clean dark-mode interfaces, highlighting the physical interaction, click sounds, tactile desk setups, and ambient key glowing.",
        agentRecommendation: "Publish high-end mockup photos of SocialHive UI inside physical studio spaces with soft natural branch shadows. Rely heavily on high-contrast black & wood table vibes."
      },
      {
        title: "Multi-modal Brand Lore Explainer",
        platforms: ["YouTube", "Instagram", "LinkedIn"],
        viralRatio: "89.7%",
        conceptDescription: "Replacing standard startup pitches with narrative 'character lore' or story-focused universe builders, creating high-effort, hyper-aesthetic video logs that make SaaS products feel like characters in a tech movie.",
        agentRecommendation: "Publish an episodic audio-guided reel called 'Diary of Agent Hive-04', describing its daily accomplishments in scanning 100k trends and executing scheduling."
      }
    ];
  }

  if (action === 'replyComment') {
    const comment = commentText ? commentText.toLowerCase() : '';
    if (comment.includes('amazing') || comment.includes('cool') || comment.includes('love')) {
      return "Appreciate the futuristic energy! Our neural agents are firing at 100% capacity for you. 🐝✨";
    }
    if (comment.includes('how') || comment.includes('work') || comment.includes('price')) {
      return "It's fully autonomous! Head over to our Agent Automation tab to build your first worker block in 2 clicks. 🛠️⚙️";
    }
    return "The workforce hive has received this transmission. Processing optimization parameters now! 🦾⚡️";
  }

  return {};
}

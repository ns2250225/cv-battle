from openai import OpenAI

client = OpenAI(
    api_key="sk-0RyLgIBj5K4gylmu339a643f720146BfBdD2DfC0320a255f",
    base_url="https://api.laozhang.ai/v1"
)

response = client.chat.completions.create(
    model="gpt-4.1",
    messages=[
        {"role": "user", "content": "介绍一下人工智能的发展历程"}
    ]
)

print(response.choices[0].message.content)
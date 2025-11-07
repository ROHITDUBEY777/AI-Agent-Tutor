from fastapi import FastAPI, Request
import openai

app = FastAPI()

@app.post("/agent")
async def agent(request: Request):
    body = await request.json()
    user_input = body["input"]

    completion = openai.ChatCompletion.create(
        model="gpt-4",
        messages=[{"role": "user", "content": user_input}]
    )
    
    return {"output": completion.choices[0].message["content"]}

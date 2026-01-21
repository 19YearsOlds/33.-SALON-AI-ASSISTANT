from langchain.llms import OpenAI

def process_command(command_text):
    llm = OpenAI(model_name="gpt-4")
    response = llm.predict(command_text)
    return response
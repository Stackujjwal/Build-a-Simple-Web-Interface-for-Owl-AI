from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/process', methods=['POST'])
def process():
    user_input = request.form.get('user_input', '')
    
    # Mock AI processing logic
    # In a real app, this would call an AI model
    if not user_input:
        result = "Please provide some input."
    else:
        # Simple dynamic response to demonstrate "processing"
        result = f"Analyzed: '{user_input}'. Insight: This appears to be a query regarding '{user_input.split()[0]}'. The Owl AI system has processed this request successfully."

    return render_template('result.html', user_input=user_input, result=result)

if __name__ == '__main__':
    app.run(debug=False)

from flask import Flask, render_template, jsonify

app = Flask(__name__, template_folder="front/templates", static_folder="front/static")

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/action/<name>')
def action(name):
    # простая заглушка для демонстрации интеграции
    return jsonify({'message': f'Выполнено действие: {name}'})

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000)

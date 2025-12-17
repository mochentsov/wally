import customtkinter as ctk  # Расширенная библиотека для создания красивых интерфейсов
from tkinter import messagebox

# Устанавливаем параметры приложения
ctk.set_appearance_mode("dark")  # Тёмный режим
ctk.set_default_color_theme("blue")  # Цветовая тема

# Функции для каждой кнопки
def set_alarm():
    messagebox.showinfo("Будильник", "Открываю настройку будильника...")

def chat_gpt():
    messagebox.showinfo("Чат GPT", "Открываю чат с GPT...")

def show_weather():
    messagebox.showinfo("Погода", "Показываю текущую погоду...")

def show_time():
    messagebox.showinfo("Время", "Показываю текущее время...")

def feature_one():
    messagebox.showinfo("Функция 1", "Открываю первую дополнительную функцию...")

def feature_two():
    messagebox.showinfo("Функция 2", "Открываю вторую дополнительную функцию...")

# Создание главного окна приложения
app = ctk.CTk()
app.title("Главный экран")  # Заголовок окна
app.geometry("1024x600")  # Фиксированный размер окна (ширина x высота)
app.resizable(False, False)  # Отключаем возможность изменения размеров окна

# Заголовок экрана
header = ctk.CTkLabel(
    app,
    text="Главный экран",
    font=ctk.CTkFont(size=28, weight="bold"),
)
header.pack(pady=10)  # Отступ сверху

# Создаём контейнер для кнопок
button_frame = ctk.CTkFrame(app)
button_frame.pack(fill="both", expand=True, padx=20, pady=10)

# Список кнопок с их функциями
buttons = [
    ("Будильник", set_alarm),
    ("Чат GPT", chat_gpt),
    ("Погода", show_weather),
    ("Время", show_time),
    ("Функция 1", feature_one),
    ("Функция 2", feature_two),
]

# Добавляем кнопки в формате 3 ряда по 2 кнопки
current_row = 0  # Текущий ряд
for i, (text, command) in enumerate(buttons):
    col = i % 2  # Вычисляем колонку (0 или 1)
    if i % 2 == 0:  # Если это первая кнопка в ряду, создаём новый ряд
        current_row += 1

    # Создание и размещение кнопки
    button = ctk.CTkButton(
        button_frame,
        text=text,
        command=command,
        width=450,  # Ширина кнопки
        height=120,  # Высота кнопки
        font=ctk.CTkFont(size=20),  # Размер текста на кнопке
        corner_radius=10,  # Скругление углов
    )
    # Располагаем кнопку в сетке
    button.grid(row=current_row, column=col, padx=10, pady=10)

# Запуск основного цикла приложения
app.mainloop()
import pygame
from config import SCREEN_WIDTH, SCREEN_HEIGHT, BACKGROUND_COLOR, TEXT_COLOR

class Screen:
    def __init__(self):
        pygame.init()
        pygame.font.init()

        self.surface = pygame.display.set_mode(
            (SCREEN_WIDTH, SCREEN_HEIGHT)
        )
        pygame.display.set_caption("Robot UI (dev mode)")

        self.font = pygame.font.SysFont("Arial", 48)

    def draw(self, state):
        self.surface.fill(BACKGROUND_COLOR)

        text = self.font.render(state.text, True, TEXT_COLOR)
        rect = text.get_rect(center=(SCREEN_WIDTH // 2, SCREEN_HEIGHT // 2))
        self.surface.blit(text, rect)

        pygame.display.flip()
import tkinter as tk
from tkinter import messagebox

def launch_wifi():
    messagebox.showinfo("WiFi", "Открываю настройки WiFi...")

def adjust_volume():
    messagebox.showinfo("Громкость", "Открываю настройку громкости...")

def set_alarm():
    messagebox.showinfo("Будильник", "Открываю настройку будильника...")

def chat_gpt():
    messagebox.showinfo("Чат GPT", "Открываю чат с GPT...")

def show_weather():
    messagebox.showinfo("Погода", "Показываю текущую погоду...")

def show_time():
    messagebox.showinfo("Время", "Показываю текущее время...")

def open_settings():
    messagebox.showinfo("Настройки", "Открываю настройки...")

# Создаем главное окно
root = tk.Tk()
root.title("Главный экран")

# Создаем кнопки
buttons = [
    ("WiFi", launch_wifi),
    ("Громкость", adjust_volume),
    ("Будильник", set_alarm),
    ("Чат GPT", chat_gpt),
    ("Погода", show_weather),
    ("Время", show_time),
    ("Настройки", open_settings),
]

# Располагаем кнопки на экране
for text, command in buttons:
    btn = tk.Button(root, text=text, command=command, width=20, height=2)
    btn.pack(pady=5)

# Запуск основного цикла приложения
root.mainloop()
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

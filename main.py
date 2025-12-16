import pygame
from ui.screen import Screen
from logic.state import RobotState
from config import FPS

def main():
    screen = Screen()
    state = RobotState()

    clock = pygame.time.Clock()
    running = True

    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        screen.draw(state)
        clock.tick(FPS)

    pygame.quit()

if __name__ == "__main__":
    main()

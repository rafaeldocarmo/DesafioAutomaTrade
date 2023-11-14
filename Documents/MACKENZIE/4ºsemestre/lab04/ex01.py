import pygame
from pygame.locals import *
from sys import exit
from gameobjects.Vector2 import Vector2

background_image_filename = 'mar.jpeg'
sprite_image_filename = 'peixe.png'
sprite2_image_filename = 'peixe2.png'

pygame.init()

screen = pygame.display.set_mode((1024, 1024), 0, 32)

background = pygame.image.load(background_image_filename).convert()
sprite = pygame.image.load(sprite_image_filename)
sprite2 = pygame.image.load(sprite2_image_filename)

clock = pygame.time.Clock()

position = Vector2(100.0, 100.0)
position2 = Vector2(300.0, 100.0)
speed = 250
heading = Vector2()
heading2 = Vector2()

def check_bounds(position):
    if position.x < 0:
        position.x = 0
    elif position.x >= screen.get_width() - 128:
        position.x = screen.get_width() - 128

    if position.y < 0:
        position.y = 0
    elif position.y >= screen.get_height() - 128:
        position.y = screen.get_height() - 128

while True:
    for event in pygame.event.get():
        if event.type == QUIT:
            pygame.quit()
            exit()

        if event.type == MOUSEBUTTONDOWN:
            destination = Vector2(*event.pos) - (Vector2(*sprite.get_size()) / 2)
            heading = Vector2.from_points(position, destination)
            heading.normalize()

            destination2 = Vector2(*event.pos) + Vector2(80, 64) - (Vector2(*sprite2.get_size()) / 2)
            heading2 = Vector2.from_points(position2, destination2)
            heading2.normalize()

    screen.blit(background, (0, 0))

    screen.blit(sprite,(position.x, position.y))
    screen.blit(sprite2,(position2.x, position2.y))

    time_passed = clock.tick()
    time_passed_seconds = time_passed / 1000.0

    distance_moved = time_passed_seconds * speed
    position += heading * distance_moved
    position2 += heading2 * distance_moved

    check_bounds(position)
    check_bounds(position2)

    pygame.display.update()
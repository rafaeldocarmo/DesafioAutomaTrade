import pygame
from pygame.locals import *
from sys import exit

pygame.init()
SCREEN_SIZE =(800,600)
screen = pygame.display.set_mode(SCREEN_SIZE, 0 ,32)

tank = pygame.image.load('tanque.jpg').convert()
tank_inicial = tank

x,y=0,0
move_x, move_y = 0,0

while True:
    for event in pygame.event.get():
        if event.type == QUIT:
            pygame.quit()
            exit()
        if event.type == KEYDOWN:
            if event.key==K_LEFT:
                move_x=-1
                tank = pygame.transform.rotate(tank_inicial, 0)
            if event.key==K_RIGHT:
                move_x=1
                tank = pygame.transform.rotate(tank_inicial, -180)
            if event.key==K_DOWN:
                move_y=1
                tank = pygame.transform.rotate(tank_inicial, 90)
            if event.key==K_UP:
                move_y=-1
                tank = pygame.transform.rotate(tank_inicial, -90)
        if event.type == KEYUP:
            if event.key == K_LEFT:
                move_x=0
            if event.key==K_RIGHT:
                move_x=0
            if event.key==K_DOWN:
                move_y=0
            if event.key==K_UP:
                move_y=0

        x += move_x
        y += move_y

        screen.fill((255,255,255))
        screen.blit(tank,(x,y))

        pygame.display.update()
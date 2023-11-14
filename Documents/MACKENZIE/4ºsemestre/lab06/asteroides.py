import math
import pygame
from pygame.locals import *
from random import randint, uniform, choice

class Asteroide:
    def __init__(self, x, y, raio, cor):
        self.x = x
        self.y = y
        self.raio = raio
        self.cor = cor
        self.velocidade_x = uniform(-1, 1)
        self.velocidade_y = uniform(-1, 1)

def colisao(ast1, ast2):
    distancia = math.sqrt(((ast1.x - ast2.x) ** 2) + ((ast1.y - ast2.y) ** 2))
    if (ast1.raio + ast2.raio) >= distancia:
        return True
    else:
        return False

asteroides = []

for _ in range(10):
    x = randint(0, 550)
    y = randint(0, 370)

    while any(colisao(Asteroide(x, y, 20, (0, 0, 0)), ast) for ast in asteroides):
        x = randint(0, 550)
        y = randint(0, 370)
    
    
    raio = choice([20, 30, 40])
    cores_por_tamanho = {20: (255, 0, 0), 30: (0, 255, 0), 40: (0, 0, 255)}
    cor = cores_por_tamanho[raio]
    asteroides.append(Asteroide(x, y, raio, cor))

pygame.init()

screen = pygame.display.set_mode((600, 400))

screen.fill((255, 255, 255))

clock = pygame.time.Clock()

while True:
    for event in pygame.event.get():
        if event.type == QUIT:
            pygame.quit()
            quit()

    screen.fill((255, 255, 255))

    colisoes = []  

    for i in range(len(asteroides)):
        for j in range(i + 1, len(asteroides)):
            if colisao(asteroides[i], asteroides[j]):
                asteroides[i].velocidade_x, asteroides[j].velocidade_x = asteroides[j].velocidade_x, asteroides[i].velocidade_x
                asteroides[i].velocidade_y, asteroides[j].velocidade_y = asteroides[j].velocidade_y, asteroides[i].velocidade_y
                colisoes.append((i, j)) 

    for colisao_atual in colisoes:
        ast1, ast2 = colisao_atual
        print(f"Colisão entre asteroides {ast1} e {ast2}")

    for asteroide in asteroides:
        asteroide.x += asteroide.velocidade_x
        asteroide.y += asteroide.velocidade_y

        if asteroide.x < asteroide.raio or asteroide.x > 570 - asteroide.raio:
            asteroide.velocidade_x *= -1
        if asteroide.y < asteroide.raio or asteroide.y > 400 - asteroide.raio:
            asteroide.velocidade_y *= -1

        pygame.draw.circle(screen, asteroide.cor, (int(asteroide.x), int(asteroide.y)), asteroide.raio, 0)

    pygame.display.flip()

    clock.tick(60)

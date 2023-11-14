import random

class Tank():
    def __init__(self, name):
        self.name = name    #nome do tanque
        self.alive = True   #para saber se o tanque está vivo ou não
        self.ammo = 5       #para armazenar a munição do tanque
        self.armor = 20     #para armazenar a armadura do tanque

    def __str__(self):
        if self.alive:
            return "%s (%i armor, %i shells)" % (self.name, self.armor, self.ammo)
        else:
            return "%s (DEADE)" % self.name

    def explode(self):
        self.alive = False
        print(self.name, "explodes!")
    
    def hit(self):
        self.armor -=10
        print(self.name, "is hit")
        if self.armor <= 0:
            self.explode()

    def fire_at(self, enemy):
        if self.ammo >=1: #verifica a qtde de balas
            self.ammo -=1 #subtrai uma bala ref a um tiro
            print(self.name, "fires on", enemy.name)
            enemy.hit()
        else:
            print(self.name, "has no shells!")

# INICIALIZANDO LISTA
tamanho_tanques = 0
while tamanho_tanques < 2 or tamanho_tanques > 10:
    tamanho_tanques_str = input("Quantos tanques(jogadores) você deseja adicionar (entre 2 e 10): ")
    tamanho_tanques = int(tamanho_tanques_str)
    
tanques = {}

# GUARDANDO OS NOMES NA LISTA
for i in range(1, tamanho_tanques + 1):
    nome = input("Digite o nome do tanque " + str(i) + ": ")
    key = chr(96 + i)
    tanque = Tank(nome)
    tanques[key] = tanque

# TAMANHO DA LISTA PARA PODER PERCORRE-LA
array_tanques = len(tanques)

# SORTEIO DO PRIMEIRO TANQUE
tanque_sorteado_letra = random.choice(list(tanques.keys()))
tanque_sorteado = tanques[tanque_sorteado_letra]

print('\nO jogo vai começar...')
print('')
print("***  O jogador que vai iniciar é: ", tanque_sorteado, "***\n")

# LISTA DE POSSIVEIS ATAQUES
print("Jogadores que são possíveis de atacar: ")
for letra, tanque in tanques.items():
    if letra != tanque_sorteado_letra:
        print(letra + ": " + str(tanque))

# LISTA PARA CONTROLAR JOGADORES QUE JA JOGARAM NA RODADA
jogadores_jogaram = []

# REALIZA O ATAQUE ESCOLHIDO DO PRIMEIRO TANQUE
while True:
    tanque_atacado_letra = input("Digite a letra do jogador que deseja atacar: ")
    
    if tanque_atacado_letra in tanques and tanque_atacado_letra != tanque_sorteado_letra:
        tanque_atacado = tanques[tanque_atacado_letra]
        tanque_sorteado.fire_at(tanque_atacado)
        
        if not tanque_atacado.alive:
            tanques.pop(tanque_atacado_letra)  

        jogadores_jogaram.append(tanque_sorteado_letra)      

        if len(jogadores_jogaram) == len(tanques):
            jogadores_jogaram = []

        break 
    else:
        print("Jogador inválido. Escolha uma letra válida.")

while array_tanques > 1:

    tanque_sorteado_letra = random.choice(list(tanques.keys()))

    while tanque_sorteado_letra in jogadores_jogaram:
        tanque_sorteado_letra = random.choice(list(tanques.keys()))

    tanque_sorteado = tanques[tanque_sorteado_letra]

    print('')
    print("***  O próximo jogador a jogar: ", tanque_sorteado, "***\n")

    print("Jogadores que são possíveis de atacar: ")
    for letra, tanque in tanques.items():
        if letra != tanque_sorteado_letra:
            print(letra + ": " + str(tanque))

    while True:
        tanque_atacado_letra = input("Digite a letra do jogador que deseja atacar: ")

        if tanque_atacado_letra == tanque_sorteado_letra:
            print("Você não pode atacar a si mesmo. Escolha outro jogador.")
            continue

        if tanque_atacado_letra in tanques and tanque_atacado_letra != tanque_sorteado_letra:
            tanque_atacado = tanques[tanque_atacado_letra]
            tanque_sorteado.fire_at(tanque_atacado)

            jogadores_jogaram.append(tanque_sorteado_letra)  

            if len(jogadores_jogaram) == len(tanques):
                print("\nFim de Rodada, assim estão os jogadores: ")
                for letra, tanque in tanques.items():
                    print(letra + ": " + str(tanque))

                jogadores_jogaram = []

            if not tanque_atacado.alive:
                tanques.pop(tanque_atacado_letra)    

            break
        else:
            print("Jogador inválido. Escolha uma letra válida.")

    array_tanques = len(tanques)


for letra, tanque in tanques.items():
    print("\nO vencedor do jogo é: ", str(tanque))
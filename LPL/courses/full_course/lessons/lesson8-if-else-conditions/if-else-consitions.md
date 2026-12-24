# Condições: if, else if e else

## A ideia

Um programa não executa sempre as mesmas linhas. Com uma **condição**, ele decide o que fazer conforme a situação: *se* isto for verdade, faz aquilo, *senão* faz outra coisa.

Uma condição é uma pergunta cuja resposta é só **verdadeiro** ou **falso**.

## Estrutura básica

```javascript
if (condicao) {
    // executa se a condição for verdadeira
} else {
    // executa se for falsa
}
```

## Operadores usados

| Operador | Significado |
|----------|-------------|
| `>` | maior que |
| `<` | menor que |
| `>=` | maior ou igual |
| `<=` | menor ou igual |
| `==` | igual a |
| `&&` | **e** (as duas condições têm de ser verdadeiras) |

## Exemplo 1: if / else if / else (hora do dia)

```javascript
let time = 0;

if (time >= 12 && time <= 17) {
    console.log("Good Afternoon");
} else if (time < 12 && time > -1) {
    console.log("Good morning");
} else {
    console.log("Good night");
}
```

O computador testa as condições **por ordem** e executa só o primeiro bloco verdadeiro. Se nenhuma for verdadeira, executa o `else`.

Com `time = 0`: a primeira é falsa, a segunda é verdadeira (0 < 12 e 0 > -1), então escreve **Good morning**.

## Exemplo 2: condição dentro de outra condição

Dá para colocar uma condição dentro de outra (condições **aninhadas**).

```javascript
let age = 19;
let hasLicence = true;

if (age >= 18) {
    console.log("Podes dirigir");

    if (hasLicence) {
        console.log("O jovem tem carta de condução");
    } else {
        console.log("Precisas de uma carta de condução");
    }
} else {
    console.log("Não podes dirigir");
}
```

A condição de dentro (`hasLicence`) só é testada se a de fora (`age >= 18`) for verdadeira.

## Exemplo 3: if simples com else

```javascript
let age2 = 16;

if (age2 >= 18) {
    console.log("Você pode entrar no site");
} else {
    console.log("Você não pode entrar");
}
```

Com `age2 = 16`, a condição é falsa e escreve **Você não pode entrar**.

## Exemplo 4: vários else if (idade)

```javascript
let age3 = -2;

if (age3 >= 18 && age3 <= 99) {
    console.log("Você pode entrar");
} else if (age3 >= 100) {
    console.log("Você é velho demais");
} else if (age3 <= 8 && age3 > 0) {
    console.log("Você é novo demais");
} else if (age3 == 0) {
    console.log("Você não pode entrar, acabou de nascer");
} else if (age3 < 0) {
    console.log("Idade negativa não existe");
} else {
    console.log("Você não pode entrar, tens de ter mais de 18 anos");
}
```

Com `age3 = -2`, só a condição `age3 < 0` é verdadeira.

O `else` final apanha todos os casos que sobraram (9 a 17 anos).

## O que aprendi

- `if` testa uma condição; `else` é o caminho alternativo.
- `else if` permite testar várias condições, em ordem.
- Só **um** bloco é executado.
- A ordem das condições importa.
- Condições podem estar dentro de outras.
- `&&` junta duas condições: ambas têm de ser verdadeiras.

## Onde tive cuidado

- `=` guarda um valor; `==` compara. Confundir os dois é um erro comum.
- Convém pensar nos **casos-limite**: o que acontece com 17, 18, 99, 100?
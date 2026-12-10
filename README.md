# Semana 02 — Maré UI (Design System com Tailwind)

Entregável 2 de **Desenvolvimento de Interfaces Dinâmicas e Reativas**, feito por **Ana**.

**Maré UI** é uma pequena biblioteca de componentes (`Button`, `Badge`, `Input`, `Card` e `Alert`) feita com **Tailwind CSS**. As variações de cada componente são escolhidas por props.

> **Trabalho em dupla:** este entregável é complementar ao de **Gabriel Januth Souza**. Como o professor pediu, fizemos a atividade em dupla e cada um construiu a própria versão, com tema, dados e identidade visual diferentes (aqui, tudo em turquesa).

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que o terminal mostrar (normalmente `http://localhost:5173`).

## Estrutura

```
src/
├── components/
│   ├── Alert/Alert.jsx
│   ├── Badge/Badge.jsx
│   ├── Button/Button.jsx
│   ├── Card/Card.jsx     ← o Card da semana 01, agora com Tailwind
│   └── Input/Input.jsx
├── App.jsx               ← vitrine dos componentes + formulário de newsletter
├── index.css             ← @tailwind base / components / utilities
└── main.jsx
tailwind.config.js        ← content apontando para src (e fonte Nunito)
```

## Partes da atividade

### Parte 1 — Instalação do Tailwind
```bash
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```
- `tailwind.config.js` com `content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}']`.
- `src/index.css` com as três diretivas `@tailwind`, importado no `main.jsx`.

### Parte 2 — Biblioteca de componentes
| Componente | Props | Valores |
|---|---|---|
| `Button` | `variant`, `size`, `disabled` | `primary`, `secondary`, `danger`, `outline` / `sm`, `md`, `lg` |
| `Badge` | `color` | `teal`, `blue`, `green`, `red`, `yellow`, `gray` |
| `Input` | `label`, `type`, `placeholder`, `error` | com `error`, borda vermelha e mensagem embaixo |
| `Card` | `titulo`, `descricao`, `imagem`, `children` | o `Card.css` da semana 01 virou classes do Tailwind |

As classes de cada variante ficam escritas por completo em objetos (ex: `variantes.danger`) e são juntadas com **`clsx`**:

```jsx
className={clsx('rounded-full font-bold', variantes[variant], tamanhos[size], disabled && 'opacity-50')}
```

### Parte 3 — Desafio: Alert
- `Alert` aceita `variant="success" | "error" | "warning"`, que muda fundo, texto, borda e ícone. Também aceita `title` e `onClose` (botão ×).
- O formulário de newsletter junta `Input`, `Button` e `Alert`: enviar vazio mostra erro, enviar certo mostra sucesso e "Limpar" mostra um aviso.

## Parte 4 — Reflexão

> **Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

**Vantagens**
- **Tudo no mesmo arquivo:** o estilo fica no JSX do componente. Na semana 01 eu alternava entre `Card.jsx` e `Card.css`; com Tailwind não preciso.
- **Sem nomes de classe e sem conflitos:** não preciso inventar `.card__titulo`, e uma classe não "vaza" para outro componente.
- **Variações viram props com facilidade:** `variant="danger"` só escolhe outro conjunto de classes.
- **Consistência:** cores, espaçamentos e tamanhos vêm de uma escala fixa (`teal-600`, `p-4`), então a interface inteira segue o mesmo padrão. Dá para personalizar no `tailwind.config.js`, como fiz com a fonte.
- **Responsivo e estados rápidos:** `hover:`, `focus:` e `md:` direto na classe, sem escrever media queries.
- **CSS final enxuto:** só as classes usadas entram no build.

**Desvantagens**
- **JSX carregado:** alguns elementos ficam com listas enormes de classes.
- **Precisa decorar a escala** e continuar sabendo CSS para entender o que cada classe faz.
- **Classes montadas com variáveis não funcionam:** ``bg-${cor}-500`` não é gerado, porque o Tailwind procura o nome inteiro no código. Por isso guardei as classes completas em objetos.
- **Repetição:** o mesmo grupo de classes aparece em vários lugares, a não ser que vire componente.
- **Depende do build** (PostCSS) e das convenções do framework.

**Conclusão:** em React as desvantagens diminuem muito, porque a repetição é resolvida justamente criando componentes como os da Maré UI. Cada componente guarda o próprio estilo e quem usa só escolhe a variante pela prop.

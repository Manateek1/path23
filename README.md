# A 23-vertex counterexample to an AutoGraphForge conjecture

**The conjecture.** Every nontrivial claw-free tree $T$ has vertex clique-cover number $\theta(T)\le 3b(T)-4$, where $b$ is the burning number. This is the candidate on [line 2233 of AutoGraphForge’s published list](https://github.com/JanPastorek/AutoGraphForge/blob/4d1a8afc99447cacd2328cca20e47b6493e8dbc5/results/survivors_by_touch.txt#L2233).

**The counterexample.** Take the path on 23 vertices. Its burning number is 5. Its clique-cover number is 12. The proposed upper bound is $3(5)-4=11$.

![Two drawings of the 23-vertex path. Five marked ignitions burn it in five rounds. Eleven pairs cover only the first 22 vertices.](path23.png)

## A proof you can check by hand

Number the vertices from 1 to 23 in order. A path is a tree, and no vertex has the three neighbors needed for a claw.

**Burning takes exactly five rounds.** Start one new fire per round. Each existing fire spreads one edge per round. Ignite vertices **3, 11, 17, 21, 23**, in that order. At the end of round five, their respective fires have reached vertices 1–7, 8–14, 15–19, 20–22, and 23. In four rounds the four fires can reach at most $7+5+3+1=16$ vertices of a path.

**Covering takes exactly twelve cliques.** A clique is a set of pairwise adjacent vertices. A path has no triangles, so eleven cliques cover at most 22 vertices. Eleven consecutive pairs and the singleton vertex 23 give a cover of size twelve.

## Which trees break the bound?

Every nontrivial claw-free tree is a path. In a tree the neighbors of a vertex are pairwise nonadjacent, so a vertex of degree at least three would induce a claw together with any three of its neighbors. A connected tree of maximum degree two is a path.

On $P_n$, pairing neighbors gives $\theta(P_n)=\lceil n/2\rceil$. The classical path burning formula is $b(P_n)=\lceil\sqrt n\rceil$. Its square comes from the maximum reach of $k$ fires on a path, namely $(2k-1)+(2k-3)+\cdots+1=k^2$. [Bonato, Janssen and Roshanbin, Theorem 2](https://math.ryerson.ca/~abonato/papers/BJR_Burning_CIAC_Nov7.pdf)

Set $k=\lceil\sqrt n\rceil$. The claim fails exactly when $n>6k-8$ within the interval $(k-1)^2<n\le k^2$.

| Burning rounds | Path orders | Orders where the conjecture fails |
| ---: | ---: | --- |
| 2–4 | 2–16 | None |
| 5 | 17–25 | 23, 24, 25 |
| 6 | 26–36 | 29 through 36 |
| 7 or more | 37 and up | All |

For $k\ge7$, even the smallest order in the interval exceeds $6k-8$, since $(k-1)^2+1-(6k-8)=(k-4)^2-6>0$. Thus **23 is the smallest counterexample, and every path from 29 vertices onward is another**. The exceptions between those ranges are paths on 26, 27 and 28 vertices.

## Run the certificate

```sh
node verify.mjs
```

The script simulates the five ignitions, checks the four-round capacity, verifies a 12-clique cover against a 12-vertex independent set, and checks the finite cases in the table. It uses only the Node.js standard library.

[AutoGraphForge research paper by Ján Pastorek](https://arxiv.org/abs/2609.03478)

# Export review

A small, invented release report for checking document handoffs.

| Check | Result |
| :--- | ---: |
| Draft documents | 2 |
| Reviewed documents | 3 |

- [x] Save editable source
- [ ] Inspect the reading copy

```mermaid
flowchart LR
  source[Markdown source] --> preview[Browser preview]
  preview --> html[HTML export]
```

For $n$ documents of size $s$, total size is $S = n \times s$.

```chartjs
{"type":"bar","data":{"labels":["Draft","Reviewed"],"datasets":[{"label":"Example documents","data":[2,3]}]}}
```

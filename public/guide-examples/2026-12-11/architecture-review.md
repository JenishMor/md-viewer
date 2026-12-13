# Document service: responsibility boundary

This is an invented service, not MDViewer infrastructure. Arrows mean sends work or writes data.

```mermaid
flowchart LR
  browser[Browser] --> api[Upload API]
  api --> queue[Work queue]
  queue --> worker[Document worker]
  worker --> store[(Object storage)]
  api --> status[(Job status)]
  worker --> status
```

The API accepts work; the worker processes it. This drawing does not specify deployment topology or timing guarantees.

```mermaid
sequenceDiagram
  participant Browser
  participant API
  participant Queue
  Browser->>API: Submit document
  alt Queue accepts job
    API->>Queue: Enqueue
    API-->>Browser: Accepted with job ID
  else Queue unavailable
    API-->>Browser: Retry later
  end
```

Open design question: how does a retry avoid creating duplicate work?

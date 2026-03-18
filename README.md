Part 1: Docker + Kubernetes

Before, monolithic applications were the standard way to build software.

Everything lived in one codebase. One deployment. One server.
It was simple, predictable, and effective, until scale arrived.

As users increased, monoliths became harder to maintain. Scaling required duplicating the entire application as the whole system existed as a single unit, which was inefficient when only specific components, like the backend, were under high traffic. As a result, horizontal scaling meant replicating the whole system rather than specific resources.

Then hosting evolved.
We moved to VPS (Virtual Private Servers — like renting a private room- private virtual environment within a building- physical server) and cloud virtual machines. Platforms like Amazon Web Services allowed developers to spin up EC2 instances instead of buying physical servers.
You could rent infrastructure without owning hardware. Revolutionary.
But it came with responsibilities:
Configure environments
Install and manage dependencies
Handle scaling manually
Maintain the OS

Then came containers.

Docker allowed us to package applications with their dependencies so they run the same everywhere. No more “it works on my machine.” we have all heard that before 😅 
But containers at a large scale require orchestration.
That’s where Kubernetes changed everything. It abstracts and automates scaling, rollouts, replication, networking, deployments, replica management, and self-healing automatically.
To understand this shift properly, I built a local cluster using Minikube.
My mindset was simple:
“If it runs in Kubernetes, it should run in Minikube.”
So I:
 - Containerized an Express backend
 - Deployed it using a Kubernetes Deployment with multiple replicas
 - Exposed it externally using type: LoadBalancer
 - Used a Service abstraction to expose Pods
 - Used SQLite inside the backend as a lightweight database tier(need a persistent Volume) 
 - Exposed the cluster publicly using Ngrok
And that’s where things became real.
When running minikube tunnel, I hit a port mismatch issue:
My Express app was listening on port 5000.
My Dockerfile exposed port 5000.
But in my Kubernetes Deployment manifest, I configured the container port as 8080.
Also service API was targeting port 8080.

The pods were running. Their endpoints were configured. But traffic wasn’t flowing.
It wasn’t a code problem.
It was a port mapping inconsistency across layers.
That debugging process forced me to understand:
Containerport vs targetport
Infrastructure as code (IaC)
LoadBalancer behavior in local clusters
How Minikube simulates cloud LoadBalancer behavior via minikube tunnel
How small misconfigurations break distributed systems.
Building this local cluster gave me a much clearer mental model of system design.
And as a developer, that mental model is crucial.
Understanding how your system behaves in production is another.
part 2 soon

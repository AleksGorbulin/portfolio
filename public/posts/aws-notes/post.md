# AWS Notes  
*Practical Lessons from Hands-On Learning*

AWS can feel overwhelming at first.  
There are dozens of services, each with its own terminology, pricing model, and best practices. Reading documentation helps, but real understanding only comes from **building and breaking things**.

These notes are a collection of practical lessons I picked up while working with AWS — especially around EC2, IAM, networking, and security. They’re not meant to be exhaustive. They’re meant to be **useful**.

---

## Start with the Basics (Seriously)

It’s tempting to jump straight into advanced services, but most AWS setups rely on the same core building blocks:

- EC2 for compute  
- IAM for permissions  
- VPC for networking  
- S3 for storage  

If you understand how these fit together, everything else becomes easier.

The biggest early mistake is treating AWS like a single server in the cloud. It’s not. It’s a collection of **managed services** designed to work together.

---

## EC2: More Than “Just a Server”

EC2 looks simple, but the details matter.

### Key lessons:
- Instance type matters more than you think  
- Security Groups are **stateful firewalls**, not just “open ports”  
- Key pairs are not optional — lose them and you lose access  

A small instance with the wrong storage or network configuration can perform worse than a properly tuned cheaper one.

Also: always know **how you will access the instance** before launching it. SSH problems are almost always configuration problems, not AWS problems.

---

## IAM: The Most Important Service You’ll Ignore (At First)

IAM is both powerful and dangerous.

Early on, it’s tempting to use:
> “AdministratorAccess and move on”

That’s fine for learning — but not for production.

### What actually matters:
- Roles are better than access keys  
- Least privilege is not optional at scale  
- Policies should describe *actions*, not services  

If something fails in AWS, IAM is often the reason.  
If something gets compromised, IAM is almost always the reason.

Understanding IAM well is one of the highest-ROI skills in AWS.

---

## Networking: VPCs Explain Everything

Once you understand VPCs, AWS becomes predictable.

Important concepts:
- Public vs private subnets  
- Route tables  
- Internet Gateways vs NAT Gateways  

A service being “public” has nothing to do with EC2 itself.  
It’s entirely about routing.

If an instance can’t reach the internet:
- Check route tables first  
- Then security groups  
- Then network ACLs  

AWS networking is logical, but only if you respect the model.

---

## Security Is a Design Choice

AWS gives you tools.  
Security comes from **how you combine them**.

Good defaults:
- No public databases  
- IAM roles instead of credentials  
- Security Groups with minimal access  
- Logs enabled from day one  

Security should not be a separate phase.  
If you “add it later,” you’re already behind.

---

## Monitoring and Logging Save Time (and Money)

Cloud problems are expensive when you can’t see them.

At minimum:
- Enable CloudWatch logs  
- Track CPU, memory, and disk usage  
- Set alarms for obvious failures  

Logs are not just for debugging.  
They help you understand usage patterns, performance issues, and cost leaks.

---

## Cost Awareness Is Part of Engineering

AWS is pay-as-you-go — which means **mistakes cost money**.

Things that silently increase bills:
- Unused EC2 instances  
- Large EBS volumes  
- NAT Gateways running 24/7  
- Forgotten snapshots  

Cost optimization is not finance work.  
It’s part of system design.

---

## Final Thoughts

AWS is not hard because it’s complex.  
It’s hard because it’s **different** from traditional infrastructure.

Once you stop thinking in terms of servers and start thinking in terms of **services, permissions, and networks**, things click.

My biggest takeaway:  
Learn AWS by building small systems, breaking them, and fixing them again.

That’s where the real understanding comes from.

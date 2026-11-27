important status code for APIs 

200 - Ok
201 - created 
204 - no content
400 - bad request
401 - unathorized
403 - forbidden
404 - not found 
409 - conflict
422 - unprocessable entity
429 - Too many requests
500 - internal server error
502 - bad gatewau
503 - service unavailable


How do you improve Node.js application performance?
Answer:

Common techniques:

Avoid blocking the event loop

Use caching

Optimize database queries

Add database indexes

Use connection pooling

Use streams for large data

Enable compression where appropriate

Use pagination

Reduce unnecessary API calls

Use worker threads for CPU-heavy work

Scale horizontally

Monitor event-loop latency

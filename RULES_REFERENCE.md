# Connection Rules Reference Guide

## Overview

Each connection can have multiple rules that control how events are processed and delivered. Rules are configured in the Connection Rules Config component.

## 1. Retry Rules

### Purpose
Automatically retry failed event deliveries to improve reliability.

### Configuration Options

**Enabled**: Toggle retry logic on/off

**Max Attempts** (1-10)
- Number of times to retry a failed delivery
- Default: 3
- Example: With 3 attempts, total tries = 1 initial + 3 retries = 4

**Retry Strategy**

1. **LINEAR**
   - Same delay between each retry
   - Config: `intervalMs` (milliseconds)
   - Example: 1000ms → wait 1s, 1s, 1s
   - Use case: Consistent rate limiting

2. **EXPONENTIAL** ⭐ Recommended
   - Increasing delay with each retry
   - Config: `backoffRate` (multiplier)
   - Example: Rate=2, Base=1s → wait 1s, 2s, 4s, 8s
   - Use case: API rate limits, temporary failures
   - Formula: `delay = intervalMs * (backoffRate ^ attempt)`

3. **FIXED**
   - Fixed delay regardless of attempt count
   - Config: `intervalMs`
   - Example: Always wait 5s between retries
   - Use case: Simple retry logic

**Timeout** (milliseconds)
- Maximum time to wait for destination response
- Default: 5000ms (5 seconds)
- Prevents hanging requests

### Example Configurations

```typescript
// Conservative: Quick retries for transient issues
{
  enabled: true,
  maxAttempts: 3,
  strategy: RetryStrategy.LINEAR,
  intervalMs: 1000,
  timeout: 3000
}

// Aggressive: Handle rate limits and backpressure
{
  enabled: true,
  maxAttempts: 5,
  strategy: RetryStrategy.EXPONENTIAL,
  backoffRate: 2,
  timeout: 10000
}

// Simple: Fixed interval
{
  enabled: true,
  maxAttempts: 2,
  strategy: RetryStrategy.FIXED,
  intervalMs: 5000,
  timeout: 5000
}
```

---

## 2. Dead Letter Queue (DLQ)

### Purpose
Store events that fail after all retry attempts for manual inspection and reprocessing.

### Configuration Options

**Enabled**: Toggle DLQ on/off

**Max Retries Before DLQ**
- How many retry attempts before moving to DLQ
- Default: 3
- Should match or be less than Retry Rules max attempts

### Use Cases

1. **Failed Webhook Deliveries**
   - Destination server down
   - Invalid auth credentials
   - Network issues

2. **Transformation Errors**
   - Invalid payload structure
   - Transformation code errors

3. **Rate Limit Exhaustion**
   - Too many requests
   - Quota exceeded

### Workflow

```
Event Received
  ↓
Attempt Delivery (1)
  ↓ (fails)
Retry Attempt (2)
  ↓ (fails)
Retry Attempt (3)
  ↓ (fails)
Move to DLQ ✓
```

### Manual Recovery (Future Feature)

```typescript
// Inspect DLQ event
const dlqEvent = getDLQEvent(eventId);

// Fix issue (e.g., update credentials)
updateDestinationAuth(destination.id, newAuth);

// Replay event
replayEvent(eventId);
```

---

## 3. Transformation Rules

### Purpose
Modify event payload before sending to destination.

### Transformation Types

#### 1. **JavaScript**

Full JavaScript environment with payload access.

```javascript
// Example: Add timestamp and user context
return {
  ...payload,
  timestamp: Date.now(),
  processedBy: 'hakunahook',
  metadata: {
    source: payload.source,
    receivedAt: new Date().toISOString()
  }
};
```

```javascript
// Example: Reshape data structure
return {
  orderId: payload.id,
  customer: {
    name: payload.customer_name,
    email: payload.customer_email
  },
  items: payload.line_items.map(item => ({
    sku: item.product_sku,
    quantity: item.qty,
    price: item.unit_price
  }))
};
```

**Available in context:**
- `payload` - Original event data
- `headers` - Original request headers
- `source` - Source metadata
- `destination` - Destination metadata

#### 2. **JSONata**

JSON query and transformation language.

```jsonata
{
  "orderId": id,
  "total": lineItems.reduce($sum, price * quantity),
  "customerEmail": customer.email
}
```

#### 3. **Template**

String template with variable substitution.

```handlebars
{
  "message": "New order {{orderId}} from {{customer.name}}",
  "amount": "{{total}}",
  "currency": "USD"
}
```

### Use Cases

1. **API Format Conversion**
   - Convert Shopify webhook to internal format
   - Transform Stripe events to accounting system

2. **Data Enrichment**
   - Add timestamps
   - Inject configuration
   - Calculate derived fields

3. **Privacy/Security**
   - Remove sensitive fields
   - Hash PII
   - Filter data

---

## 4. Filter Rules

### Purpose
Only process events that match specific conditions.

### Configuration

**Enabled**: Toggle filtering on/off

**Match Logic**
- **Match ALL** (AND): Event must satisfy all conditions
- **Match ANY** (OR): Event must satisfy at least one condition

### Filter Operators

1. **EQUALS**: Exact match
   ```typescript
   { field: 'status', operator: 'EQUALS', value: 'completed' }
   // Matches: status === 'completed'
   ```

2. **NOT_EQUALS**: Exclusion
   ```typescript
   { field: 'type', operator: 'NOT_EQUALS', value: 'test' }
   // Matches: type !== 'test'
   ```

3. **CONTAINS**: Substring search
   ```typescript
   { field: 'email', operator: 'CONTAINS', value: '@company.com' }
   // Matches: email.includes('@company.com')
   ```

4. **GREATER_THAN**: Numeric comparison
   ```typescript
   { field: 'amount', operator: 'GREATER_THAN', value: 100 }
   // Matches: amount > 100
   ```

5. **LESS_THAN**: Numeric comparison
   ```typescript
   { field: 'quantity', operator: 'LESS_THAN', value: 10 }
   // Matches: quantity < 10
   ```

6. **REGEX**: Pattern matching
   ```typescript
   { field: 'orderId', operator: 'REGEX', value: '^ORD-\\d{6}$' }
   // Matches: /^ORD-\d{6}$/.test(orderId)
   ```

7. **EXISTS**: Field presence
   ```typescript
   { field: 'customerId', operator: 'EXISTS', value: true }
   // Matches: customerId !== undefined
   ```

### Example Filters

```typescript
// Only high-value orders
{
  enabled: true,
  matchAll: true,
  conditions: [
    { field: 'total', operator: 'GREATER_THAN', value: 1000 },
    { field: 'status', operator: 'EQUALS', value: 'paid' }
  ]
}

// Skip test events
{
  enabled: true,
  matchAll: true,
  conditions: [
    { field: 'environment', operator: 'NOT_EQUALS', value: 'test' },
    { field: 'email', operator: 'NOT_CONTAINS', value: '@test.com' }
  ]
}

// Multiple payment methods (OR logic)
{
  enabled: true,
  matchAll: false, // ANY condition
  conditions: [
    { field: 'payment.method', operator: 'EQUALS', value: 'credit_card' },
    { field: 'payment.method', operator: 'EQUALS', value: 'paypal' }
  ]
}
```

---

## 5. Rate Limit Rules

### Purpose
Control the rate of event delivery to prevent overwhelming destinations.

### Configuration Options

**Enabled**: Toggle rate limiting on/off

**Requests Per Second**
- Maximum requests per second
- Example: 10 req/s

**Requests Per Minute** (Optional)
- Maximum requests per minute
- Example: 600 req/min
- Provides additional control

**Requests Per Hour** (Optional)
- Maximum requests per hour
- Example: 10,000 req/hr
- For API quota management

**Burst Size** (Optional)
- Maximum requests in a burst
- Example: 50
- Allows temporary spikes within limits

### Rate Limiting Algorithms

**Token Bucket** (Recommended)
- Tokens added at steady rate
- Burst size = bucket capacity
- Smooth traffic with burst tolerance

**Fixed Window**
- Reset counter every window
- Simple but can have edge cases

**Sliding Window**
- More accurate
- Better distribution

### Use Cases

1. **API Quota Management**
   ```typescript
   {
     enabled: true,
     requestsPerSecond: 5,
     requestsPerHour: 10000,
     burstSize: 20
   }
   ```

2. **Prevent Overwhelming Destination**
   ```typescript
   {
     enabled: true,
     requestsPerSecond: 10,
     requestsPerMinute: 500
   }
   ```

3. **Cost Control (Paid APIs)**
   ```typescript
   {
     enabled: true,
     requestsPerMinute: 100,
     requestsPerHour: 5000
   }
   ```

---

## Rule Execution Order

Events are processed through rules in this order:

```
1. FILTER
   ↓ (if passes)
2. TRANSFORM
   ↓
3. RATE LIMIT (queue if needed)
   ↓
4. DELIVER TO DESTINATION
   ↓ (if fails)
5. RETRY
   ↓ (if all retries fail)
6. DLQ
```

---

## Best Practices

### Retry Rules
✅ Use exponential backoff for external APIs
✅ Set reasonable max attempts (3-5)
✅ Configure appropriate timeouts
✅ Log retry attempts for debugging
❌ Don't retry non-retryable errors (4xx)
❌ Don't set infinite retries

### DLQ
✅ Always enable for production
✅ Monitor DLQ size
✅ Set up alerts for DLQ growth
✅ Regularly review and replay
❌ Don't ignore DLQ events
❌ Don't auto-retry DLQ without fixing root cause

### Transformations
✅ Test transformations before deploying
✅ Handle edge cases and null values
✅ Keep transformations simple and focused
✅ Add error handling in JavaScript
❌ Don't modify original payload reference
❌ Don't perform async operations
❌ Don't include secrets in transformation code

### Filters
✅ Use filters to reduce unnecessary processing
✅ Combine with transformations for efficiency
✅ Document filter logic clearly
✅ Test with sample data
❌ Don't create overly complex filter logic
❌ Don't filter security-critical events

### Rate Limits
✅ Align with destination API limits
✅ Leave headroom (80% of limit)
✅ Set burst size for traffic spikes
✅ Monitor queue size
❌ Don't set limits too low (events will queue)
❌ Don't forget to account for retries

---

## Testing Rules

```typescript
// Test retry logic
const testRetry = {
  retry: {
    enabled: true,
    maxAttempts: 2,
    strategy: RetryStrategy.LINEAR,
    intervalMs: 100,
    timeout: 1000
  }
};

// Send test event
sendTestEvent(connectionId, {
  test: true,
  shouldFail: true // Force failure to test retry
});

// Verify retry attempts in logs
checkEventLogs(eventId);
```

---

## Monitoring & Observability

Track these metrics per connection:

- **Retry Rate**: % of events that needed retry
- **DLQ Rate**: % of events that went to DLQ
- **Transformation Errors**: Count of failed transformations
- **Filtered Events**: Count of events filtered out
- **Rate Limited Events**: Count of queued events
- **Average Processing Time**: Time from receive to deliver

Set up alerts for:
- DLQ size > threshold
- Retry rate > 20%
- Transformation errors > 0
- Rate limit queue growing
- Processing time degradation

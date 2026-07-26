import { ProjectTemplate } from '../types';

export const SAMPLE_PROJECTS: ProjectTemplate[] = [
  {
    id: 'microservices-auth',
    name: 'Distributed Microservice Gateway & JWT Auth System',
    language: 'typescript',
    description: 'High-performance Node.js / Express API Gateway with JWT validation, rate limiting, and Redis token caching.',
    code: `import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import redis from 'redis';

const app = express();
app.use(express.json());

const client = redis.createClient({ url: process.env.REDIS_URL });
const JWT_SECRET = process.env.JWT_SECRET || "fallback_super_secret_key_12345"; // Warning: hardcoded fallback

// Rate Limiter Middleware
const rateLimiter = async (req: Request, res: Response, next: NextFunction) => {
  const ip = req.ip || '127.0.0.1';
  const requests = await client.incr(ip);
  if (requests === 1) {
    await client.expire(ip, 60);
  }
  if (requests > 100) {
    return res.status(429).json({ error: "Too many requests. Rate limit exceeded." });
  }
  next();
};

app.use(rateLimiter);

// Auth Middleware
export const authenticateToken = (req: any, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ error: "Access token required" });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: "Invalid or expired token" });
    req.user = user;
    next();
  });
};

app.get('/api/v1/user/profile', authenticateToken, async (req: any, res: Response) => {
  // Query user data
  res.json({ status: "success", user: req.user, timestamp: new Date() });
});

app.listen(3000, () => {
  console.log("Gateway listening on port 3000");
});`
  },
  {
    id: 'python-ai-vision',
    name: 'AI Image Quality Analysis & Detection Pipeline',
    language: 'python',
    description: 'Computer Vision & Deep Learning preprocessing pipeline using OpenCV, Numpy, and PyTorch.',
    code: `import cv2
import numpy as np
import torch
import os

class ImageProcessingPipeline:
    def __init__(self, model_path="model.pth"):
        self.model_path = model_path
        # Insecure loading if untrusted model file is used without safety checks
        if os.path.exists(model_path):
            self.model = torch.load(model_path)
            self.model.eval()

    def preprocess_frame(self, image_bytes):
        # Convert raw bytes to image matrix
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            raise ValueError("Invalid image buffer")
            
        # Resize & normalize
        resized = cv2.resize(img, (224, 224))
        normalized = resized.astype(np.float32) / 255.0
        
        # Transpose HWC to CHW
        chw_tensor = np.transpose(normalized, (2, 0, 1))
        tensor = torch.tensor(chw_tensor).unsqueeze(0)
        return tensor

    def detect_anomalies(self, tensor):
        with torch.no_grad():
            predictions = self.model(tensor)
            scores = torch.softmax(predictions, dim=1)
            confidence, class_id = torch.max(scores, 1)
            return {
                "class_id": int(class_id.item()),
                "confidence": float(confidence.item())
            }

if __name__ == "__main__":
    pipeline = ImageProcessingPipeline()
    print("Pipeline Initialized successfully.")`
  },
  {
    id: 'java-order-processor',
    name: 'Concurrent Order Processing & Payment Ledger Engine',
    language: 'java',
    description: 'Enterprise Java thread-safe order processor with ExecutorService and transactional persistence.',
    code: `package com.cse.project.engine;

import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.logging.Logger;

public class OrderProcessingEngine {
    private static final Logger LOGGER = Logger.getLogger(OrderProcessingEngine.class.getName());
    private final ExecutorService threadPool = Executors.newFixedThreadPool(10);
    private final ConcurrentHashMap<String, String> orderStore = new ConcurrentHashMap<>();
    private final AtomicInteger processedCount = new AtomicInteger(0);

    public CompletableFuture<Boolean> processOrder(String orderId, double amount, String customerEmail) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                LOGGER.info("Processing order: " + orderId + " for amount: $" + amount);
                
                // Simulate intensive DB verification & Payment Gateway call
                Thread.sleep(150);
                
                if (amount <= 0) {
                    throw new IllegalArgumentException("Invalid order amount");
                }
                
                orderStore.put(orderId, "COMPLETED");
                processedCount.incrementAndGet();
                return true;
            } catch (Exception e) {
                LOGGER.severe("Order failed: " + e.getMessage());
                orderStore.put(orderId, "FAILED");
                return false;
            }
        }, threadPool);
    }

    public int getProcessedCount() {
        return processedCount.get();
    }

    public void shutdown() {
        threadPool.shutdown();
    }
}`
  },
  {
    id: 'cpp-memory-pool',
    name: 'High-Performance C++ Lock-Free Memory Pool & Thread Safety',
    language: 'cpp',
    description: 'C++ Systems project implementing custom memory allocation and pointer validation.',
    code: `#include <iostream>
#include <vector>
#include <memory>
#include <mutex>

template <typename T>
class MemoryPool {
private:
    struct Chunk {
        T object;
        bool in_use;
    };
    std::vector<Chunk> pool;
    std::mutex pool_mutex;
    size_t capacity;

public:
    MemoryPool(size_t size) : capacity(size) {
        pool.resize(size);
        for (size_t i = 0; i < size; ++i) {
            pool[i].in_use = false;
        }
    }

    T* allocate() {
        std::lock_guard<std::mutex> lock(pool_mutex);
        for (size_t i = 0; i < capacity; ++i) {
            if (!pool[i].in_use) {
                pool[i].in_use = true;
                return &pool[i].object;
            }
        }
        return nullptr; // Pool exhausted
    }

    void deallocate(T* ptr) {
        std::lock_guard<std::mutex> lock(pool_mutex);
        for (size_t i = 0; i < capacity; ++i) {
            if (&pool[i].object == ptr) {
                pool[i].in_use = false;
                return;
            }
        }
    }
};

int main() {
    MemoryPool<int> intPool(100);
    int* val = intPool.allocate();
    if (val) {
        *val = 42;
        std::cout << "Allocated value: " << *val << std::endl;
        intPool.deallocate(val);
    }
    return 0;
}`
  },
  {
    id: 'sql-vulnerable-db',
    name: 'Secure Relational Database Schema & Audit Logging',
    language: 'sql',
    description: 'PostgreSQL Relational Schema with Row-Level Security, Indexes, and Automated Audit Triggers.',
    code: `-- CSE Final Year Project: Relational E-Commerce Database Schema
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'student',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audit_logs (
    log_id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(user_id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    ip_address VARCHAR(45),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for high-performance lookup
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_audit_timestamp ON audit_logs(timestamp);

-- Row Level Security (RLS) Policy
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY user_self_access ON users
    FOR ALL
    USING (user_id = current_setting('app.current_user_id')::INTEGER);`
  }
];

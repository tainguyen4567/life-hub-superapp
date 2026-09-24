package com.lifehub.financial_service;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.redis.core.RedisTemplate;

import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest
class FinancialServiceApplicationTests {

	@Autowired
	private RedisTemplate<String, Object> redisTemplate;

	@Test
	void contextLoads() {
	}

	@Test
	void testRedisConnection() {
		String testKey = "health:redis";
		redisTemplate.opsForValue().set(testKey, "UP");
		Object val = redisTemplate.opsForValue().get(testKey);
		assertEquals("UP", val);
		redisTemplate.delete(testKey);
	}
}

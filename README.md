# 算力分时调度

独立站点。同一设备同一时段只能成交一次。

- Redis `SET NX PX` 分布式锁
- `ZSET` 延迟队列到期扣费
- `INCR` 滑动窗口限流
- 本地短缓存 + Redis GET/SET pipeline

## 本地运行

```bash
pnpm i
pnpm dev
pnpm simulate:lease
```

配置 `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` 后，所有实例共享同一把锁。

Vercel 导入本仓库即可得到长期独立域名，和 PixelVault / TeamBoard 一样。

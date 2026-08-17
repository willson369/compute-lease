import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
	title: '算力分时调度',
	description:
		'Redis SET NX 分布式锁、ZSET 延迟队列、滑动窗口限流。同一设备同一时段只能成交一次。'
};

export default function RootLayout({
	children
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="zh-CN">
			<body className="bg-zinc-50 text-zinc-800 antialiased dark:bg-zinc-950 dark:text-zinc-100">
				{children}
			</body>
		</html>
	);
}

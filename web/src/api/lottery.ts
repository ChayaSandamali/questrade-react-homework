const API_BASE_URL = import.meta.env.VITE_API_URL;

export interface LotteryFormValues {
  lotteryName: string;
  lotteryPrize: string;
}

export async function saveLottery(values: LotteryFormValues): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/lotteries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "simple",
      name: values.lotteryName.trim(),
      prize: values.lotteryPrize.trim(),
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      (error as { error?: string }).error ??
        `Failed to save lottery (${response.status})`,
    );
  }
}

export const ModerationBot = {
  checkMessage: (userId: string, text: string) => {
    if (text.includes('幹') || text.includes('垃圾')) {
      return { status: 'rejected' as const, reason: '包含不雅字眼' };
    }
    return { status: 'pending' as const, reason: null };
  }
};

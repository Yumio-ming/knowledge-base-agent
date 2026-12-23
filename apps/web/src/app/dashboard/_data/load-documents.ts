import type { LibraryDocument } from '../_lib/library';

/**
 * 资料接口还不存在，所以真实用户得到的是空资料库。
 * 示例资料需要同时满足：next dev（生产构建不会加载）和 ZHIXU_SAMPLE_DATA=1。
 */
export async function loadDocuments(): Promise<{ documents: LibraryDocument[]; isSample: boolean }> {
  if (process.env.NODE_ENV === 'development' && process.env.ZHIXU_SAMPLE_DATA === '1') {
    const { sampleDocuments } = await import('./sample-documents');
    return { documents: sampleDocuments, isSample: true };
  }
  return { documents: [], isSample: false };
}
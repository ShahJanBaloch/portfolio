import Certificate, { ICertificate } from '../models/Certificate';

export const getCertificates = async (query: any): Promise<ICertificate[]> => {
  const { page = 1, limit = 10, category, search, sort } = query;

  const filter: any = {};
  if (category) filter.category = category;
  if (search) filter.title = { $regex: search, $options: 'i' };

  const sortOptions: any = {};
  if (sort) {
    const [key, order] = sort.split(':');
    sortOptions[key] = order === 'desc' ? -1 : 1;
  }

  const certificates = await Certificate.find(filter)
    .sort(sortOptions)
    .skip((page - 1) * limit)
    .limit(Number(limit));

  return certificates;
};

export const createCertificate = async (
  certificateData: Partial<ICertificate>
): Promise<ICertificate> => {
  const certificate = new Certificate(certificateData);
  return await certificate.save();
};

export const updateCertificate = async (
  id: string,
  certificateData: Partial<ICertificate>
): Promise<ICertificate | null> => {
  return await Certificate.findByIdAndUpdate(id, certificateData, { new: true });
};

export const deleteCertificate = async (id: string): Promise<ICertificate | null> => {
  return await Certificate.findByIdAndDelete(id);
};
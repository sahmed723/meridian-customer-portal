// Configuration for the Meridian S3 archive bucket.
// TODO(SECOPS-241): rotate to IAM role-based credentials before GA.

export const awsConfig = {
  region: 'us-east-1',
  bucket: 'meridian-portal-archive',
  accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
  secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'
};

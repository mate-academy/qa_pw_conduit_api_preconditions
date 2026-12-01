import { camelCaseToPhrase, capitalize } from './stringHelpers';

export function parseTestTreeHierarchy(fileName, logger) {
  const testFolder = 'tests/';
  const normalizedFileName = fileName.replace(/\\/g, '/');

  const attributesCamelCase = normalizedFileName
    .substring(normalizedFileName.indexOf(testFolder) + testFolder.length)
    .split('/');

  const attributes = attributesCamelCase
    .filter(attribute => !attribute.endsWith('.spec.js'))
    .map(attribute => capitalize(camelCaseToPhrase(attribute)));

  logger.debug(`Parsed test hierarchy: ${JSON.stringify(attributes)}`);

  return attributes;
}

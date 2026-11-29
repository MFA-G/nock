// Compile-time regression test for the public filtering signatures.
// `npm run lint:ts` fails if they stop accepting their arguments.
import nock from '../../index.ts'

const scope = nock('http://example.test')

scope.filteringPath(/id=\d+/, 'id=1')
scope.filteringPath((path: string) => path.replace(/id=\d+/, 'id=1'))

scope.filteringRequestBody(/secret/, 'redacted')
scope.filteringRequestBody((body: string) => body.replace(/secret/, 'redacted'))
scope.filteringRequestBody(
  (body: string, recordedBody: string) => body + recordedBody,
)

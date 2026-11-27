import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInquiryEmailContent,
  EmailNotConfiguredError,
  escapeHtml,
  sendInquiryEmail,
  stripHeaderNewlines,
  validateInquiryPayload,
} from './inquiryMailer.ts';

test('validateInquiryPayload requires all three fields', () => {
  const empty = validateInquiryPayload({});
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.projectDetails);
});

test('validateInquiryPayload rejects invalid email and short details', () => {
  const invalid = validateInquiryPayload({
    name: 'Asha',
    email: 'not-an-email',
    projectDetails: 'Short note',
  });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.name, undefined);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.projectDetails);
});

test('stripHeaderNewlines and escapeHtml neutralize header and HTML injection', () => {
  assert.equal(stripHeaderNewlines("Ada\r\nBcc: evil@x.com"), 'Ada Bcc: evil@x.com');
  assert.equal(
    escapeHtml('<script>alert("xss")</script>'),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
  );
});

test('buildInquiryEmailContent formats safe subject and escaped HTML', () => {
  const content = buildInquiryEmailContent(
    {
      name: 'Marco Rossi',
      email: 'marco@example.com',
      packageInterest: 'Photography Inquiry',
      projectDetails: 'Looking for <b>portrait</b> photography next Friday.',
    },
    'INQ-TEST1'
  );
  assert.equal(content.subject, 'New Photography Inquiry (INQ-TEST1) from Marco Rossi');
  assert.match(content.html, /&lt;b&gt;portrait&lt;\/b&gt;/);
  assert.match(content.text, /marco@example\.com/);
});

test('sendInquiryEmail throws EmailNotConfiguredError when no mail credentials are set', async () => {
  await assert.rejects(
    () =>
      sendInquiryEmail(
        {
          name: 'Marco Rossi',
          email: 'marco@example.com',
          packageInterest: 'Photography Inquiry',
          projectDetails: 'Looking for portrait photography session in Messina.',
        },
        {}
      ),
    EmailNotConfiguredError
  );
});

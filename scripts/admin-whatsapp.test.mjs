import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildProjectPackMessage, buildWhatsappUrl } from '../src/lib/admin-whatsapp.ts';
const projects = [
  { title: 'Supraja IRIS Resort Plots', link: '/projects/supraja-iris-resort-plots', brochure: '/brochures/supraja-iris-brochure.pdf', availabilityMapUrl: 'https://suprajagroup.tranquilcrmp.in/mobileapp/newmaps/4' },
  { title: 'Bridge County', link: '/projects/bridge-county', brochure: '/brochures/bridge-county-brochure.pdf', availabilityMapUrl: 'https://suprajagroup.tranquilcrmp.in/mobileapp/newmaps/2' },
];
test('personalised pack includes both brochures, project pages, live plots, site location maps and construction image', () => {
  const msg = buildProjectPackMessage('  Test   Customer ', projects);
  assert.match(msg, /^Hello Test Customer garu,/);
  for (const project of projects) for (const link of [project.link, project.brochure, project.availabilityMapUrl]) assert.ok(msg.includes(link));
  assert.match(msg, /supraja-iris-gallery-1\.webp/);
  assert.ok(msg.includes('🗺️ Site Location (Google Maps): https://www.google.com/maps/search/?api=1&query=Supraja%20IRIS%20Resorts'));
  assert.ok(msg.includes('🗺️ Site Location (Google Maps): https://www.google.com/maps/search/?api=1&query=Supraja%20Bridge%20County'));
  assert.equal((msg.match(/https:\/\//g) || []).length, 9);
  assert.doesNotMatch(msg, /Assigned Sales Executive|Regards/);
  assert.match(buildProjectPackMessage('', projects), /^Hello,/);
});
test('WhatsApp URL normalises Indian phone numbers and correctly encodes text', () => {
  const message = buildProjectPackMessage('Test & Customer', projects);
  for (const number of ['9123456789', '+91 91234 56789', '09123456789']) {
    const url = new URL(buildWhatsappUrl(number, message));
    assert.equal(url.pathname, '/919123456789');
    assert.equal(url.searchParams.get('text'), message);
  }
});

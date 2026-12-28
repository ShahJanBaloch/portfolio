const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:3001/api';

async function testAPI() {
  console.log('Testing API endpoints...\n');

  try {
    const projectsRes = await fetch(`${BASE_URL}/projects`);
    const projectsData = await projectsRes.json();
    console.log('=== /api/projects ===');
    console.log('Success:', projectsData.success);
    console.log('Count:', projectsData.data?.length || 0);
    console.log('Projects:', projectsData.data?.map(p => ({ title: p.title, slug: p.slug })));
    console.log();

    const skillsRes = await fetch(`${BASE_URL}/skills`);
    const skillsData = await skillsRes.json();
    console.log('=== /api/skills ===');
    console.log('Success:', skillsData.success);
    console.log('Count:', skillsData.data?.length || 0);
    console.log('Skills:', skillsData.data?.map(s => ({ name: s.name })));
    console.log();

    const certsRes = await fetch(`${BASE_URL}/certificates`);
    const certsData = await certsRes.json();
    console.log('=== /api/certificates ===');
    console.log('Success:', certsData.success);
    console.log('Count:', certsData.data?.length || 0);
    console.log('Certificates:', certsData.data?.map(c => ({ title: c.title })));

  } catch (err) {
    console.log('Error:', err.message);
  }
}

testAPI();
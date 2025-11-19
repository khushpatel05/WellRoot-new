// Quick test script to verify the personalization route is working
// Run this with: node test-route.js

const testRoute = async () => {
  try {
    // Test GET request
    console.log('Testing GET /api/personalizations...');
    const getResponse = await fetch('http://localhost:5000/api/personalizations');
    const getData = await getResponse.json();
    console.log('GET Response:', getData);
    
    if (getResponse.ok) {
      console.log('✓ GET route is working!');
    } else {
      console.log('✗ GET route failed:', getData);
      return;
    }
    
    // Test POST request
    console.log('\nTesting POST /api/personalizations...');
    const postResponse = await fetch('http://localhost:5000/api/personalizations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        planId: 'test-1',
        planTitle: 'Test Plan',
        ageGroup: 'adults',
        startDate: '2024-12-15',
        goalFocus: 'energy',
        activityWindow: 'morning',
        mealStructure: '3meal',
        nonNegotiables: 'No dairy',
        coachingPreferences: []
      }),
    });
    
    const postData = await postResponse.json();
    console.log('POST Response:', postData);
    
    if (postResponse.ok) {
      console.log('✓ POST route is working!');
    } else {
      console.log('✗ POST route failed:', postData);
    }
  } catch (error) {
    console.error('Error testing route:', error.message);
    console.log('\nMake sure:');
    console.log('1. Backend server is running on port 5000');
    console.log('2. Server was restarted after adding the route');
    console.log('3. No errors in server console');
  }
};

testRoute();


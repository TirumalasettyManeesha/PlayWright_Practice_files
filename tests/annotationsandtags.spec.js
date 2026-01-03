const {test,expect}=require('@playwright/test')

test.skip('skip this test',async({page})=>{
    
});

test('mark as fail test',async({page})=>{
    test.fail();
    
});

test('slow the test',async({page})=>{
    test.slow();
})

// test.only('run only spec tests',async({page})=>{

// });

test.fixme('test not yet ready',async({page})=>{

});

test('skip conditionally',async({page,browserName})=>{
    test.skip(browserName==='chromium','skipping on chromium');
});

//tags
test('tagged test one @smoke',async({page})=>{

});
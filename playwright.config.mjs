export default {
    testDir: './e2e',
    timeout: 45000,
    workers: 1,
    use: {
        headless: true,
        trace: 'retain-on-failure'
    }
}

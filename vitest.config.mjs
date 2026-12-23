import { createD2VitestConfig } from '@cgjgh/node-red-dashboard-2-test-kit/vue'

export default createD2VitestConfig({
    cwd: process.cwd(),
    test: {
        include: ['test/**/*.vitest.mjs'],
        css: true,
        server: {
            deps: {
                inline: ['@j2only/slide-unlock']
            }
        }
    }
})

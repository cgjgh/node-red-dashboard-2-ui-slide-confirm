import { mountD2Widget } from '@cgjgh/node-red-dashboard-2-test-kit/vue'
import { describe, expect, it } from 'vitest'
import { createStore } from 'vuex'

import UISlideConfirm from '../ui/components/UISlideConfirm.vue'

describe('UISlideConfirm component', () => {
    it('renders slide-unlock initially, transitions on complete, and formats MDI icons', async () => {
        const widgetProps = {
            label: 'Confirm Action',
            text: 'slide to confirm',
            successText: 'confirmed',
            iconSuccess: 'check',
            circle: true,
            animate: true,
            sliderHeight: 50,
            textSize: 20,
            timeout: 0,
            controlledWidgets: []
        }

        const store = createStore({
            modules: {
                ui: {
                    namespaced: true,
                    state: () => ({ widgets: {} }),
                    mutations: {
                        setProperty () {}
                    }
                },
                data: {
                    namespaced: true,
                    state: () => ({ messages: {} }),
                    mutations: {
                        bind (state, payload) {
                            state.messages[payload.widgetId] = payload.msg
                        }
                    }
                }
            }
        })

        const { wrapper, actions, unmount } = mountD2Widget(UISlideConfirm, {
            id: 'sc-ui-1',
            props: widgetProps,
            state: {
                enabled: true,
                visible: true
            },
            global: {
                plugins: [store],
                mocks: {
                    getProperty: (key) => widgetProps[key],
                    updateDynamicProperty: (key, val) => {
                        if (val !== undefined) widgetProps[key] = val
                    }
                },
                stubs: {
                    'v-row': { template: '<div><slot /></div>' },
                    'v-col': { template: '<div><slot /></div>' },
                    'v-progress-circular': { template: '<div class="progress-ring"><slot /></div>' },
                    'v-icon': { template: '<i class="v-icon-stub"><slot /></i>' },
                    'slide-unlock': {
                        name: 'SlideUnlock',
                        emits: ['completed'],
                        data () {
                            return { Slider: { IsComplete: false } }
                        },
                        methods: {
                            reset () { this.Slider.IsComplete = false },
                            complete () { this.Slider.IsComplete = true }
                        },
                        template: '<button class="slide-unlock-stub" @click="Slider.IsComplete = true; $emit(\'completed\')">slide to confirm</button>'
                    }
                }
            }
        })

        expect(wrapper.find('.slide-unlock-stub').exists()).toBe(true)
        expect(wrapper.vm.makeMdiIcon('check')).toBe('mdi-check')
        expect(wrapper.vm.makeMdiIcon('mdi-shield-check')).toBe('mdi-shield-check')

        await wrapper.find('.slide-unlock-stub').trigger('click')
        expect(wrapper.find('.progress-ring').exists()).toBe(true)
        expect(wrapper.find('.v-icon-stub').text()).toBe('mdi-check')

        const emittedActions = actions()
        expect(emittedActions.length).toBeGreaterThanOrEqual(1)
        expect(emittedActions[0].args[1].payload).toBe('confirmed')
        unmount()
    })
})

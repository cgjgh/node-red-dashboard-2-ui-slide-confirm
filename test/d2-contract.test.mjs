import assert from 'node:assert/strict'
import path from 'node:path'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'

import { assertValidD2Package } from '@cgjgh/node-red-dashboard-2-test-kit/bundle'
import { createWidgetHarness } from '@cgjgh/node-red-dashboard-2-test-kit/server'

import registerNode from '../nodes/ui-slide-confirm.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function registerWithEachNode (RED) {
    if (typeof RED.nodes.eachNode !== 'function') {
        RED.nodes.eachNode = () => {}
    }
    return registerNode(RED)
}

describe('ui-slide-confirm Dashboard 2.0 contract', () => {
    it('registers, initializes locked state, handles ui_update.label, and emits initial message', async () => {
        const h1 = createWidgetHarness(registerWithEachNode, 'ui-slide-confirm', {
            id: 'slide-confirm-1',
            label: 'Safety Confirm',
            passthru: false,
            controlledWidgets: []
        })

        // Wait for initial 100ms timeout emitting { enabled: false, visible: false }
        await new Promise(resolve => setTimeout(resolve, 160))
        assert.ok(h1.sent.length >= 1)
        assert.equal(h1.sent[0].enabled, false)
        assert.equal(h1.sent[0].visible, false)

        // Check beforeSend handles dynamic ui_update.label
        if (typeof h1.evts?.beforeSend === 'function') {
            h1.evts.beforeSend({ ui_update: { label: 'Unlock Pump' } })
            assert.equal(h1.base.stores.state.getProperty('slide-confirm-1', 'label'), 'Unlock Pump')
        }

        h1.close()
    })

    it('passes assertValidD2Package()', () => {
        const summary = assertValidD2Package(path.resolve(__dirname, '..'))
        assert.equal(summary.valid, true)
        assert.equal(summary.widgets[0].component, 'UISlideConfirm')
    })
})

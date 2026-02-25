const StateMachine = require('javascript-state-machine');

/**
 * Example of mapping a BPMN Process to a Finite State Machine
 * 
 * BPMN Flow:
 * (Start Event: Order Received) 
 *   -> [Task: Check Inventory] 
 *   -> <Exclusive Gateway: In Stock?>
 *        ├── Yes -> [Task: Process Payment] -> (End Event: Order Completed)
 *        └── No  -> (End Event: Order Cancelled)
 */

const orderBPMNProcess = new StateMachine({
    init: 'start_event', // (Start Event)

    transitions: [
        // Transitioning from Start Event to the first Task
        { name: 'startProcess', from: 'start_event', to: 'checking_inventory' },

        // Gateway branching: from Check Inventory Task
        { name: 'inStock', from: 'checking_inventory', to: 'processing_payment' },
        { name: 'outOfStock', from: 'checking_inventory', to: 'order_cancelled' },

        // Transitioning from Process Payment to End Event
        { name: 'paymentSuccess', from: 'processing_payment', to: 'order_completed' },
        { name: 'paymentFail', from: 'processing_payment', to: 'order_cancelled' }
    ],

    methods: {
        // --- TASK: Check Inventory ---
        onCheckingInventory: function () {
            console.log('\n[Task] Checking Inventory...');

            // Simulate async task (e.g., database lookup)
            setTimeout(() => {
                const hasStock = Math.random() > 0.5; // Randomly decide if in stock

                console.log(`\n<Gateway> Is product in stock? ${hasStock ? 'Yes' : 'No'}`);
                if (hasStock) {
                    // Trigger transition based on gateway logic
                    this.inStock();
                } else {
                    this.outOfStock();
                }
            }, 1000);
        },

        // Lifecycle hook for when the transition occurs
        onInStock: function () {
            console.log('-> Routing to Process Payment Task');
        },
        onOutOfStock: function () {
            console.log('-> Routing to Order Cancelled End Event');
        },

        // --- TASK: Process Payment ---
        onProcessingPayment: function () {
            console.log('\n[Task] Processing Payment...');

            // Simulate async payment processing
            setTimeout(() => {
                console.log('Payment successful.');
                // Move to End Event
                this.paymentSuccess();
            }, 1000);
        },

        // --- END EVENTS ---
        onOrderCompleted: function () {
            console.log('\n(End Event) Order Completed successfully! [FSM Terminated]');
        },

        onOrderCancelled: function () {
            console.log('\n(End Event) Order Cancelled. Process aborted. [FSM Terminated]');
        }
    }
});

// Run the BPMN Process Example
console.log('BPMN Process Engine Started.');
console.log('(Start Event) Order Received.');

// Trigger the first task
orderBPMNProcess.startProcess();

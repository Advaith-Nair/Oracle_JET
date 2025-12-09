define([
    'knockout',
    'ojs/ojarraydataprovider',
    'ojs/ojtable',
    'ojs/ojchart',
    'ojs/ojdialog',
    'ojs/ojbutton',
    'ojs/ojinputtext',
    'ojs/ojinputnumber',
    'ojs/ojselectsingle',
    'ojs/ojconverter-number'
], function(ko, ArrayDataProvider, ojtable, ojchart, ojdialog, ojbutton, ojinputtext, ojinputnumber, ojselect, NumberConverter) {
    
    function DashboardViewModel() {
        console.log("Dashboard Loaded: Persistent Version");

        const STORAGE_KEY = "advaith_invoices_v1";

        // --- HELPER 1: LOAD DATA ---
        const loadData = () => {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                return JSON.parse(stored);
            } else {
                // Default data if memory is empty
                return [
                    { id: 101, vendor: "Dell Inc.", amount: 15000, status: "Paid" },
                    { id: 102, vendor: "Nvidia Corp", amount: 85000, status: "Pending" },
                    { id: 103, vendor: "Oracle Cloud", amount: 4200, status: "Rejected" },
                    { id: 104, vendor: "Cisco Systems", amount: 12500, status: "Paid" }
                ];
            }
        };

        // --- HELPER 2: SAVE DATA ---
        this.saveData = () => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.masterData));
            console.log("Saved to Local Storage.");
        };

        // --- 1. DATA SETUP ---
        // Initialize Master Data from Memory (instead of hardcoded)
        this.masterData = loadData();

        // The Observable Array (The UI View)
        this.invoiceData = ko.observableArray([...this.masterData]);

        this.dataProvider = new ArrayDataProvider(this.invoiceData, {
            keyAttributes: 'id'
        });

        // --- 2. CHART DATA ---
        this.chartData = ko.observableArray([]); 
        this.chartDataProvider = new ArrayDataProvider(this.chartData, {
            keyAttributes: 'id'
        });

        // --- 3. CONVERTER ---
        this.currencyConverter = new NumberConverter.IntlNumberConverter({
            style: 'currency',
            currency: 'USD',
            currencyDisplay: 'symbol'
        });

        // --- 4. INPUTS ---
        this.filterString = ko.observable("");
        this.inputVendor = ko.observable("");
        this.inputAmount = ko.observable(0);
        this.inputStatus = ko.observable("Pending");
        this.isEditMode = ko.observable(false);
        this.currentEditId = null;

        // --- 5. LOGIC ---

        // Recalculate Chart
        this.updateChart = () => {
            let totalPaid = 0, totalPending = 0, totalRejected = 0;

            this.invoiceData().forEach(invoice => {
                let val = Number(invoice.amount);
                if (isNaN(val)) val = 0;
                if (invoice.status === "Paid") totalPaid += val;
                if (invoice.status === "Pending") totalPending += val;
                if (invoice.status === "Rejected") totalRejected += val;
            });

            this.chartData([
                { id: 1, series: "Paid", value: totalPaid },
                { id: 2, series: "Pending", value: totalPending },
                { id: 3, series: "Rejected", value: totalRejected }
            ]);
        };

        // Total Footer
        this.totalSpend = ko.computed(() => {
            let total = 0;
            this.invoiceData().forEach(inv => {
                let val = Number(inv.amount);
                if (!isNaN(val)) total += val;
            });
            return this.currencyConverter.format(total);
        });

        // --- SEARCH LOGIC ---
        this.filterString.subscribe((newValue) => {
            const filter = newValue.toLowerCase();
            if (!filter) {
                this.invoiceData([...this.masterData]);
            } else {
                const filtered = this.masterData.filter(item => 
                    item.vendor.toLowerCase().includes(filter)
                );
                this.invoiceData(filtered);
            }
            this.updateChart();
        });

        // --- SAFE ACTION LISTENERS ---
        // These are called by the HTML. They don't need arguments.
        // They figure out the data themselves.
        
        this.handleDelete = (event) => {
            // 1. Get the button that was clicked
            const buttonElement = event.detail.originalEvent.target;
            
            // 2. Ask Knockout: "What data belongs to this button?"
            const context = ko.contextFor(buttonElement);
            
            // 3. Extract the Row Data (Works safely)
            // In JET Tables, the data is inside '$current.row'
            const rowData = context.$current.row;

            console.log("Delete Requested for:", rowData.vendor);
            
            // 4. Perform Logic
            const masterIndex = this.masterData.findIndex(item => item.id == rowData.id);
            if (masterIndex > -1) {
                this.masterData.splice(masterIndex, 1);
            }
            this.saveData();
            this.invoiceData.remove(item => item.id == rowData.id);
            this.updateChart();
        };

        this.handleEdit = (event) => {
            const buttonElement = event.detail.originalEvent.target;
            const context = ko.contextFor(buttonElement);
            const rowData = context.$current.row;

            console.log("Edit Requested for:", rowData.vendor);

            this.isEditMode(true);
            this.currentEditId = rowData.id;
            this.inputVendor(rowData.vendor);
            this.inputAmount(rowData.amount);
            this.inputStatus(rowData.status);
            document.getElementById("createDialog").open();
        };

        // --- DIALOG FUNCTIONS ---
        this.openCreateDialog = () => {
            this.isEditMode(false);
            this.inputVendor("");
            this.inputAmount(0);
            this.inputStatus("Pending");
            document.getElementById("createDialog").open();
        };

        this.closeDialog = () => document.getElementById("createDialog").close();

        this.saveInvoice = () => {
            if (this.inputVendor() === "") return;

            if (this.isEditMode()) {
                // Update Master
                const index = this.masterData.findIndex(i => i.id == this.currentEditId);
                if (index > -1) {
                    this.masterData[index] = {
                        id: this.currentEditId,
                        vendor: this.inputVendor(),
                        amount: Number(this.inputAmount()),
                        status: this.inputStatus()
                    };
                }
            } else {
                // Create New
                const newInvoice = {
                    id: Date.now(),
                    vendor: this.inputVendor(),
                    amount: Number(this.inputAmount()),
                    status: this.inputStatus()
                };
                this.masterData.push(newInvoice);
            }

            // Reset View
            this.filterString(""); // Clear filter to show all data
            this.invoiceData([...this.masterData]);
            this.saveData();
            this.updateChart();
            this.closeDialog();
        };

        // Init
        this.updateChart();
    }

    return DashboardViewModel;
});
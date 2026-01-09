export default {
    template: `
        <form class="mt-4" @submit.prevent="add">
            <div class="border border-gray-600 bg-white text-black">
            <input v-model="newAssignment" type="text" placeholder="Add assignment" class="p-2"/>
            <button type="submit" class="p-2 border-l hover:bg-gray-100">Add</button>
            </div>
        </form>
    `,

    data() {
        return {
            newAssignment : ''
        }
    },

    methods: {
        add(){
            this.$emit('add', this.newAssignment);
            this.newAssignment = ''
        }

    }
}
class CommandManager {
    commandIDs = {};
    commandKeys = {};
    constructor () {
        
    }

    addID(ID, handler) {
        if (this.commandIDs[ID]) {
            return Utils.quickError("ID Already Taken");
        }
        this.commandIDs[ID] = handler;
    }

    addKey (ID, key) {
        if (this.commandKeys[key]) {
            return Utils.quickError("Key Already Taken");
        }
        if (!this.commandIDs[ID]){
            return Utils.quickError("ID not found!")
        }
        this.commandKeys[key] = ID; 
    }
}
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return PasswordInput;
    }
});
const _easy = require("easy");
const _constants = require("../../constants");
class PasswordInput extends _easy.Input {
    getPassword() {
        const value = this.getValue(), password = value; ///
        return password;
    }
    clearPassword() {
        const password = _constants.EMPTY_STRING, value = password; ///
        this.setValue(value);
    }
    parentContext() {
        const getPassword = this.getPassword.bind(this), clearPassword = this.clearPassword.bind(this);
        return {
            getPassword,
            clearPassword
        };
    }
    static tagName = "input";
    static defaultProperties = {
        type: "password"
    };
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9leGFtcGxlL212Y0FwcGxpY2F0aW9uL3ZpZXcvaW5wdXQvcGFzc3dvcmQuanMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IElucHV0IH0gZnJvbSBcImVhc3lcIjtcblxuaW1wb3J0IHsgRU1QVFlfU1RSSU5HIH0gZnJvbSBcIi4uLy4uL2NvbnN0YW50c1wiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQYXNzd29yZElucHV0IGV4dGVuZHMgSW5wdXQge1xuICBnZXRQYXNzd29yZCgpIHtcbiAgICBjb25zdCB2YWx1ZSA9IHRoaXMuZ2V0VmFsdWUoKSxcbiAgICAgICAgICBwYXNzd29yZCA9IHZhbHVlOyAvLy9cblxuICAgIHJldHVybiBwYXNzd29yZDtcbiAgfVxuXG4gIGNsZWFyUGFzc3dvcmQoKSB7XG4gICAgY29uc3QgcGFzc3dvcmQgPSBFTVBUWV9TVFJJTkcsXG4gICAgICAgICAgdmFsdWUgPSBwYXNzd29yZDsgLy8vXG5cbiAgICB0aGlzLnNldFZhbHVlKHZhbHVlKTtcbiAgfVxuXG4gIHBhcmVudENvbnRleHQoKSB7XG5cdCAgY29uc3QgZ2V0UGFzc3dvcmQgPSB0aGlzLmdldFBhc3N3b3JkLmJpbmQodGhpcyksXG5cdFx0XHRcdCAgY2xlYXJQYXNzd29yZCA9IHRoaXMuY2xlYXJQYXNzd29yZC5iaW5kKHRoaXMpO1xuXG4gICAgcmV0dXJuICh7XG4gICAgICBnZXRQYXNzd29yZCxcbiAgICAgIGNsZWFyUGFzc3dvcmRcbiAgICB9KTtcbiAgfVxuXG4gIHN0YXRpYyB0YWdOYW1lID0gXCJpbnB1dFwiO1xuXG4gIHN0YXRpYyBkZWZhdWx0UHJvcGVydGllcyA9IHtcbiAgICB0eXBlOiBcInBhc3N3b3JkXCJcbiAgfTtcbn1cbiJdLCJuYW1lcyI6WyJQYXNzd29yZElucHV0IiwiSW5wdXQiLCJnZXRQYXNzd29yZCIsInZhbHVlIiwiZ2V0VmFsdWUiLCJwYXNzd29yZCIsImNsZWFyUGFzc3dvcmQiLCJFTVBUWV9TVFJJTkciLCJzZXRWYWx1ZSIsInBhcmVudENvbnRleHQiLCJiaW5kIiwidGFnTmFtZSIsImRlZmF1bHRQcm9wZXJ0aWVzIiwidHlwZSJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7K0JBTUE7OztlQUFxQkE7OztzQkFKQzsyQkFFTztBQUVkLE1BQU1BLHNCQUFzQkMsV0FBSztJQUM5Q0MsY0FBYztRQUNaLE1BQU1DLFFBQVEsSUFBSSxDQUFDQyxRQUFRLElBQ3JCQyxXQUFXRixPQUFPLEdBQUc7UUFFM0IsT0FBT0U7SUFDVDtJQUVBQyxnQkFBZ0I7UUFDZCxNQUFNRCxXQUFXRSx1QkFBWSxFQUN2QkosUUFBUUUsVUFBVSxHQUFHO1FBRTNCLElBQUksQ0FBQ0csUUFBUSxDQUFDTDtJQUNoQjtJQUVBTSxnQkFBZ0I7UUFDZixNQUFNUCxjQUFjLElBQUksQ0FBQ0EsV0FBVyxDQUFDUSxJQUFJLENBQUMsSUFBSSxHQUMzQ0osZ0JBQWdCLElBQUksQ0FBQ0EsYUFBYSxDQUFDSSxJQUFJLENBQUMsSUFBSTtRQUU5QyxPQUFRO1lBQ05SO1lBQ0FJO1FBQ0Y7SUFDRjtJQUVBLE9BQU9LLFVBQVUsUUFBUTtJQUV6QixPQUFPQyxvQkFBb0I7UUFDekJDLE1BQU07SUFDUixFQUFFO0FBQ0oifQ==
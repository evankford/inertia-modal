import resolver from './resolver'
import preserveBackdrop from './preserveBackdrop'
import supportPartialReloads from "./supportPartialReloads.js";

export const plugin = {
  install(app, options) {
    resolver.setResolveCallback(options.resolve)

    preserveBackdrop()
    supportPartialReloads()
  },
}

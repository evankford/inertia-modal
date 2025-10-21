import axios from 'axios'
import { usePage } from '@inertiajs/vue3'

/**
 * Update the partial component header for in-modal requests
 */
export default function () {
  axios.interceptors.request.use(function(request) {

    if (request.headers['x-inertia-modal-key'] && request.headers['x-inertia-partial-component'] ) {

      let { component, props } = usePage();
      request.headers['x-inertia-partial-component'] = props?.modal?.component || component;
    }

    return response
  });
}

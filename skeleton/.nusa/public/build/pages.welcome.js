// ../node_modules/.bun/esm-env@1.2.2/node_modules/esm-env/true.js
var true_default = true;
// ../node_modules/.bun/esm-env@1.2.2/node_modules/esm-env/dev-fallback.js
var node_env = globalThis.process?.env?.NODE_ENV;
var dev_fallback_default = node_env && !node_env.toLowerCase().startsWith("prod");
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/shared/utils.js
var is_array = Array.isArray;
var index_of = Array.prototype.indexOf;
var includes = Array.prototype.includes;
var array_from = Array.from;
var object_keys = Object.keys;
var define_property = Object.defineProperty;
var get_descriptor = Object.getOwnPropertyDescriptor;
var object_prototype = Object.prototype;
var array_prototype = Array.prototype;
var get_prototype_of = Object.getPrototypeOf;
var is_extensible = Object.isExtensible;
var has_own_property = Object.prototype.hasOwnProperty;
var noop = () => {};
function run_all(arr) {
  for (var i = 0;i < arr.length; i++) {
    arr[i]();
  }
}
function deferred() {
  var resolve;
  var reject;
  var promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/constants.js
var DERIVED = 1 << 1;
var EFFECT = 1 << 2;
var MANAGED_EFFECT = 1 << 24;
var BLOCK_EFFECT = 1 << 4;
var BRANCH_EFFECT = 1 << 5;
var ROOT_EFFECT = 1 << 6;
var BOUNDARY_EFFECT = 1 << 7;
var PAUSED = 1 << 8;
var CONNECTED = 1 << 9;
var DIRTY = 1 << 11;
var MAYBE_DIRTY = 1 << 12;
var INERT = 1 << 13;
var DESTROYED = 1 << 14;
var REACTION_RAN = 1 << 15;
var DESTROYING = 1 << 25;
var EFFECT_TRANSPARENT = 1 << 16;
var EAGER_EFFECT = 1 << 17;
var EFFECT_PRESERVED = 1 << 19;
var EFFECT_OFFSCREEN = 1 << 28;
var EFFECT_POST_COMMIT = 1 << 20;
var REACTION_IS_UPDATING = 1 << 21;
var ASYNC = 1 << 22;
var ERROR_VALUE = 1 << 23;
var HAS_ABORT_CONTROLLER = 1 << 27;
var ASSIGNED = 1 << 26;
var STATE_SYMBOL = Symbol("$state");
var COMPONENT_SYMBOL = Symbol("component");
var LEGACY_PROPS = Symbol("legacy props");
var PROXY_PATH_SYMBOL = Symbol("proxy path");
var ATTRIBUTES_CACHE = Symbol("attributes");
var CLASS_CACHE = Symbol("class");
var STYLE_CACHE = Symbol("style");
var TEXT_CACHE = Symbol("text");
var FORM_RESET_HANDLER = Symbol("form reset");
var HMR_ANCHOR = Symbol("hmr anchor");
var STALE_REACTION = new class StaleReactionError extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
};
var IS_XHTML = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var ELEMENT_NODE = 1;
var TEXT_NODE = 3;
var COMMENT_NODE = 8;
var DOCUMENT_FRAGMENT_NODE = 11;
var CUSTOM_RENDERER_NODE_TYPE_MAP = {
  fragment: DOCUMENT_FRAGMENT_NODE,
  element: ELEMENT_NODE,
  text: TEXT_NODE,
  comment: COMMENT_NODE
};

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/constants.js
var EACH_ITEM_REACTIVE = 1;
var EACH_INDEX_REACTIVE = 1 << 1;
var EACH_IS_CONTROLLED = 1 << 2;
var EACH_IS_ANIMATED = 1 << 3;
var EACH_ITEM_IMMUTABLE = 1 << 4;
var PROPS_IS_RUNES = 1 << 1;
var PROPS_IS_UPDATED = 1 << 2;
var PROPS_IS_BINDABLE = 1 << 3;
var PROPS_IS_LAZY_INITIAL = 1 << 4;
var TRANSITION_OUT = 1 << 1;
var TRANSITION_GLOBAL = 1 << 2;
var TEMPLATE_FRAGMENT = 1;
var TEMPLATE_USE_SVG = 1 << 2;
var TEMPLATE_USE_MATHML = 1 << 3;
var HYDRATION_START = "[";
var HYDRATION_START_ELSE = "[!";
var HYDRATION_START_FAILED = "[?";
var HYDRATION_END = "]";
var HYDRATION_ERROR = {};
var ELEMENT_PRESERVE_ATTRIBUTE_CASE = 1 << 1;
var ELEMENT_IS_INPUT = 1 << 2;
var UNINITIALIZED = Symbol("uninitialized");
var FILENAME = Symbol("filename");
var HMR = Symbol("hmr");
var NAMESPACE_HTML = "http://www.w3.org/1999/xhtml";

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/warnings.js
var bold = "font-weight: bold";
var normal = "font-weight: normal";
function await_reactivity_loss(values) {
  if (dev_fallback_default) {
    console.warn(`%c[svelte] ${"await_reactivity_loss"}
%c${`Detected reactivity loss when reading \`${values.name}\`. This happens when state is read in an async function after an earlier \`await\``}
https://svelte.dev/e/${"await_reactivity_loss"}`, bold, normal);
  } else {
    console.warn(`https://svelte.dev/e/${"await_reactivity_loss"}`);
  }
}
function await_waterfall(values) {
  if (dev_fallback_default) {
    console.warn(`%c[svelte] ${"await_waterfall"}
%c${`An async derived, \`${values.name}\` (${values.location}) was not read immediately after it resolved. This often indicates an unnecessary waterfall, which can slow down your app`}
https://svelte.dev/e/${"await_waterfall"}`, bold, normal);
  } else {
    console.warn(`https://svelte.dev/e/${"await_waterfall"}`);
  }
}
function derived_inert(values) {
  if (dev_fallback_default) {
    console.warn(`%c[svelte] ${"derived_inert"}
%c${`Reading a derived belonging to a now-destroyed effect may result in stale values`}
https://svelte.dev/e/${"derived_inert"}`, bold, normal);
  } else {
    console.warn(`https://svelte.dev/e/${"derived_inert"}`);
  }
}
function flush_sync_ignored(values) {
  if (dev_fallback_default) {
    console.warn(`%c[svelte] ${"flush_sync_ignored"}
%c${`In Svelte 6, \`flushSync\` will be a no-op while updates are being processed. Its callback will still run, but pending updates will not be flushed by this call. Using the \`experimental.async\` flag opts into this behaviour today`}
https://svelte.dev/e/${"flush_sync_ignored"}`, bold, normal);
  } else {
    console.warn(`https://svelte.dev/e/${"flush_sync_ignored"}`);
  }
}
function hydration_mismatch(values) {
  if (dev_fallback_default) {
    console.warn(`%c[svelte] ${"hydration_mismatch"}
%c${values?.location !== undefined ? `Hydration failed because the initial UI does not match what was rendered on the server. The error occurred near ${values.location}` : `Hydration failed because the initial UI does not match what was rendered on the server`}
https://svelte.dev/e/${"hydration_mismatch"}`, bold, normal);
  } else {
    console.warn(`https://svelte.dev/e/${"hydration_mismatch"}`);
  }
}
function lifecycle_double_unmount(values) {
  if (dev_fallback_default) {
    console.warn(`%c[svelte] ${"lifecycle_double_unmount"}
%c${`Tried to unmount a component that was not mounted`}
https://svelte.dev/e/${"lifecycle_double_unmount"}`, bold, normal);
  } else {
    console.warn(`https://svelte.dev/e/${"lifecycle_double_unmount"}`);
  }
}
function state_proxy_equality_mismatch(values) {
  if (dev_fallback_default) {
    console.warn(`%c[svelte] ${"state_proxy_equality_mismatch"}
%c${`Reactive \`$state(...)\` proxies and the values they proxy have different identities. Because of this, comparisons with \`${values.operator}\` will produce unexpected results`}
https://svelte.dev/e/${"state_proxy_equality_mismatch"}`, bold, normal);
  } else {
    console.warn(`https://svelte.dev/e/${"state_proxy_equality_mismatch"}`);
  }
}
function svelte_boundary_reset_noop(values) {
  if (dev_fallback_default) {
    console.warn(`%c[svelte] ${"svelte_boundary_reset_noop"}
%c${`A \`<svelte:boundary>\` \`reset\` function only resets the boundary the first time it is called`}
https://svelte.dev/e/${"svelte_boundary_reset_noop"}`, bold, normal);
  } else {
    console.warn(`https://svelte.dev/e/${"svelte_boundary_reset_noop"}`);
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/hydration.js
var hydrating = false;
function set_hydrating(value) {
  hydrating = value;
}
var hydrating_data = false;
function set_hydrating_data(value) {
  hydrating_data = value;
}
var hydrate_node;
function set_hydrate_node(node) {
  if (node === null) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  return hydrate_node = node;
}
function hydrate_next() {
  return set_hydrate_node(get_next_sibling(hydrate_node));
}
function reset(node) {
  if (!hydrating)
    return;
  if (get_next_sibling(hydrate_node) !== null) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  hydrate_node = node;
}
function next(count = 1) {
  if (hydrating) {
    var i = count;
    var node = hydrate_node;
    while (i--) {
      node = get_next_sibling(node);
    }
    hydrate_node = node;
  }
}
function skip_nodes(remove = true) {
  var depth = 0;
  var node = hydrate_node;
  while (true) {
    if (node_type(node) === COMMENT_NODE) {
      var data = get_node_value(node) ?? "";
      if (data === HYDRATION_END) {
        if (depth === 0)
          return node;
        depth -= 1;
      } else if (data === HYDRATION_START || data === HYDRATION_START_ELSE || data.startsWith(HYDRATION_START_FAILED) || data[0] === "[" && !isNaN(Number(data.slice(1)))) {
        depth += 1;
      }
    }
    var next = get_next_sibling(node);
    if (remove)
      remove_node(node);
    node = next;
  }
}
function read_hydration_instruction(node) {
  if (!node || node_type(node) !== COMMENT_NODE) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  return get_node_value(node) ?? "";
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/reactivity/equality.js
function equals(value) {
  return value === this.v;
}
function safe_not_equal(a, b) {
  return a != a ? b == b : a !== b || a !== null && typeof a === "object" || typeof a === "function";
}
function safe_equals(value) {
  return !safe_not_equal(value, this.v);
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/shared/errors.js
function invariant_violation(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"invariant_violation"}
${`An invariant violation occurred, meaning Svelte's internal assumptions were flawed. This is a bug in Svelte, not your app — please open an issue at https://github.com/sveltejs/svelte, citing the following message: "${values.message}"`}
https://svelte.dev/e/${"invariant_violation"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"invariant_violation"}`);
  }
}
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/errors.js
function custom_renderer_unsupported_operation(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"custom_renderer_unsupported_operation"}
${`\`${values.operation}\` is not supported when rendering with a custom renderer`}
https://svelte.dev/e/${"custom_renderer_unsupported_operation"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"custom_renderer_unsupported_operation"}`);
  }
}
function derived_references_self(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"derived_references_self"}
${`A derived value cannot reference itself recursively`}
https://svelte.dev/e/${"derived_references_self"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"derived_references_self"}`);
  }
}
function each_key_duplicate(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"each_key_duplicate"}
${values?.value !== undefined ? `Keyed each block has duplicate key \`${values.value}\` at indexes ${values.a} and ${values.b}` : `Keyed each block has duplicate key at indexes ${values.a} and ${values.b}`}
https://svelte.dev/e/${"each_key_duplicate"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"each_key_duplicate"}`);
  }
}
function each_key_volatile(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"each_key_volatile"}
${`Keyed each block has key that is not idempotent — the key for item at index ${values.index} was \`${values.a}\` but is now \`${values.b}\`. Keys must be the same each time for a given item`}
https://svelte.dev/e/${"each_key_volatile"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"each_key_volatile"}`);
  }
}
function effect_update_depth_exceeded(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"effect_update_depth_exceeded"}
${`Maximum update depth exceeded. This typically indicates that an effect reads and writes the same piece of state`}
https://svelte.dev/e/${"effect_update_depth_exceeded"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"effect_update_depth_exceeded"}`);
  }
}
function hydration_failed(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"hydration_failed"}
${`Failed to hydrate the application`}
https://svelte.dev/e/${"hydration_failed"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"hydration_failed"}`);
  }
}
function invalid_bundler_config(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"invalid_bundler_config"}
${`Svelte's DOM operations have not been initialized. This can happen if a bundler incorrectly removes side-effect-only imports. Check the \`sideEffects\` setting in your package.json`}
https://svelte.dev/e/${"invalid_bundler_config"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"invalid_bundler_config"}`);
  }
}
function rune_outside_svelte(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"rune_outside_svelte"}
${`The \`${values.rune}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files`}
https://svelte.dev/e/${"rune_outside_svelte"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"rune_outside_svelte"}`);
  }
}
function state_descriptors_fixed(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"state_descriptors_fixed"}
${`Property descriptors defined on \`$state\` objects must contain \`value\` and always be \`enumerable\`, \`configurable\` and \`writable\`.`}
https://svelte.dev/e/${"state_descriptors_fixed"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"state_descriptors_fixed"}`);
  }
}
function state_prototype_fixed(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"state_prototype_fixed"}
${`Cannot set prototype of \`$state\` object`}
https://svelte.dev/e/${"state_prototype_fixed"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"state_prototype_fixed"}`);
  }
}
function state_unsafe_mutation(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"state_unsafe_mutation"}
${`Updating state inside \`$derived(...)\`, \`$inspect(...)\` or a template expression is forbidden. If the value should not be reactive, declare it without \`$state\``}
https://svelte.dev/e/${"state_unsafe_mutation"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"state_unsafe_mutation"}`);
  }
}
function svelte_boundary_reset_onerror(values) {
  if (dev_fallback_default) {
    const error = new Error(`${"svelte_boundary_reset_onerror"}
${`A \`<svelte:boundary>\` \`reset\` function cannot be called while an error is still being handled`}
https://svelte.dev/e/${"svelte_boundary_reset_onerror"}`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/${"svelte_boundary_reset_onerror"}`);
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/flags/index.js
var async_mode_flag = false;
var legacy_mode_flag = false;
var tracing_mode_flag = false;
var custom_renderers_flag = false;

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/task.js
var micro_tasks = [];
function run_micro_tasks() {
  var tasks = micro_tasks;
  micro_tasks = [];
  run_all(tasks);
}
function queue_micro_task(fn) {
  if (micro_tasks.length === 0 && !is_flushing_sync) {
    var tasks = micro_tasks;
    queueMicrotask(() => {
      if (tasks === micro_tasks)
        run_micro_tasks();
    });
  }
  micro_tasks.push(fn);
}
function flush_tasks() {
  while (micro_tasks.length > 0) {
    run_micro_tasks();
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/reactivity/status.js
var STATUS_MASK = ~(DIRTY | MAYBE_DIRTY);
function set_signal_status(signal, status) {
  signal.f = signal.f & STATUS_MASK | status;
}
function update_derived_status(derived) {
  if ((derived.f & CONNECTED) !== 0 || derived.edges === null) {
    set_signal_status(derived, 0);
  } else {
    set_signal_status(derived, MAYBE_DIRTY);
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/shared/dev.js
function get_error(label) {
  const error = new Error;
  const stack = get_stack();
  if (stack.length === 0) {
    return null;
  }
  stack.unshift(`
`);
  define_property(error, "stack", {
    value: stack.join(`
`)
  });
  define_property(error, "name", {
    value: label
  });
  return error;
}
function get_stack() {
  const limit = Error.stackTraceLimit;
  Error.stackTraceLimit = Infinity;
  const stack = new Error().stack;
  Error.stackTraceLimit = limit;
  if (!stack)
    return [];
  const lines = stack.split(`
`);
  const new_lines = [];
  for (let i = 0;i < lines.length; i++) {
    const line = lines[i];
    const posixified = line.replaceAll("\\", "/");
    if (line.trim() === "Error") {
      continue;
    }
    if (line.includes("validate_each_keys")) {
      return [];
    }
    if (posixified.includes("svelte/src/internal") || posixified.includes("node_modules/.vite")) {
      continue;
    }
    new_lines.push(line);
  }
  return new_lines;
}
function invariant(condition, message) {
  if (!dev_fallback_default) {
    throw new Error("invariant(...) was not guarded by if (DEV)");
  }
  if (!condition)
    invariant_violation({ message });
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/context.js
var component_context = null;
function set_component_context(context) {
  component_context = context;
}
var dev_stack = null;
function set_dev_stack(stack) {
  dev_stack = stack;
}
var dev_current_component_function = null;
function set_dev_current_component_function(fn) {
  dev_current_component_function = fn;
}
function push(props, runes = false, fn) {
  component_context = {
    p: component_context,
    i: false,
    c: null,
    e: null,
    s: props,
    x: null,
    r: active_effect,
    l: legacy_mode_flag && !runes ? { s: null, u: null, $: [] } : null
  };
  if (dev_fallback_default) {
    component_context.function = fn;
    dev_current_component_function = fn;
  }
}
function pop(component) {
  var context = component_context;
  var effects = context.e;
  if (effects !== null) {
    context.e = null;
    for (var fn of effects) {
      create_user_effect(fn);
    }
  }
  if (component !== undefined) {
    context.x = component;
  }
  context.i = true;
  component_context = context.p;
  if (dev_fallback_default) {
    dev_current_component_function = component_context?.function ?? null;
  }
  return mark_as_component(component);
}
function mark_as_component(component = {}) {
  define_property(component, COMPONENT_SYMBOL, { value: true });
  return component;
}
function is_runes() {
  return !legacy_mode_flag || component_context !== null && component_context.l === null;
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/custom-renderer/state.js
var current_renderer = null;
function set_renderer(value) {
  current_renderer = value;
}
var depth = 0;
var suspended_hydration_at = [];
function push_renderer(value) {
  var previous = current_renderer;
  current_renderer = value;
  depth += 1;
  if (hydrating && value !== null) {
    set_hydrating(false);
    suspended_hydration_at.push(depth);
  }
  return previous;
}
function pop_renderer(previous) {
  if (suspended_hydration_at[suspended_hydration_at.length - 1] === depth) {
    suspended_hydration_at.pop();
    set_hydrating(true);
  }
  depth -= 1;
  current_renderer = previous;
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/reactivity/async.js
function flatten(blockers, sync, async, fn) {
  var parent = active_effect;
  var deriveds = sync.map(is_runes() ? derived : derived_safe_equal);
  if (dev_fallback_default) {
    deriveds.forEach((d, i) => {
      d.label = sync[i].toString().replace("() => ", "").replaceAll("$.eager(() => ", "$state.eager(").replace(/\$\.get\((.+?)\)/g, (_, id) => id);
    });
  }
  if (!async_mode_flag) {
    fn(deriveds);
    return;
  }
  var pending = blockers.filter((b) => !b.settled);
  if (pending.length > 0) {
    var restore = capture(hydrating || hydrating_data);
    var decrement_pending = increment_pending();
    var p = pending.length === 1 ? pending[0].promise : Promise.all(pending.map((b) => b.promise));
    p.then(() => {
      if ((parent.f & DESTROYED) !== 0) {
        return;
      }
      restore(pending[0].run.get_batch());
      try {
        run();
      } catch (error) {
        invoke_error_boundary(error, parent);
      } finally {
        unset_context();
      }
    }).finally(decrement_pending);
  } else {
    run();
  }
  function run() {
    if (blockers.some((b) => b.failed))
      return;
    if (async.length === 0) {
      fn(deriveds);
      return;
    }
    var signals = async.map((fn) => async_expression(fn));
    var effect = null;
    block(() => {
      for (var s of signals) {
        if (is_uninitialized(s)) {
          get(s);
          return;
        }
      }
      if (effect !== null) {
        current_batch.revalidate_branch(effect);
      } else {
        effect = branch(() => {
          try {
            fn([...deriveds, ...signals]);
          } catch (error) {
            invoke_error_boundary(error, parent);
          }
        });
      }
    }, EFFECT_TRANSPARENT);
  }
}
function capture(hydrate_data = false) {
  var previous_effect = active_effect;
  var previous_reaction = active_reaction;
  var previous_component_context = component_context;
  var previous_batch = current_batch;
  var previous_renderer = custom_renderers_flag ? current_renderer : null;
  if (dev_fallback_default) {
    var previous_dev_stack = dev_stack;
  }
  return function restore(batch = previous_batch) {
    set_active_effect(previous_effect);
    set_active_reaction(previous_reaction);
    set_component_context(previous_component_context);
    set_hydrating_data(hydrate_data);
    if (custom_renderers_flag) {
      set_renderer(previous_renderer);
    }
    if (batch !== null && (previous_effect.f & DESTROYED) === 0) {
      merge_target(batch).activate();
    }
    if (dev_fallback_default) {
      set_reactivity_loss_tracker(null);
      set_dev_stack(previous_dev_stack);
    }
  };
}
var restored = false;
function unset_context(deactivate_batch = true) {
  restored = false;
  set_hydrating_data(false);
  set_active_effect(null);
  set_active_reaction(null);
  set_component_context(null);
  if (custom_renderers_flag) {
    set_renderer(null);
  }
  if (deactivate_batch)
    current_batch?.deactivate();
  if (dev_fallback_default) {
    set_reactivity_loss_tracker(null);
    set_dev_stack(null);
  }
}
var current_runner = null;
function increment_pending() {
  var effect = active_effect;
  var boundary = effect.b;
  var batch = merge_target(current_batch);
  batch.increment(effect);
  boundary?.update_effect_pending(1);
  return () => {
    boundary?.update_effect_pending(-1);
    merge_target(batch).decrement(effect);
  };
}
function merge_target(batch) {
  while (batch.merged !== null)
    batch = batch.merged;
  return batch;
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dev/debug.js
function stringify_derived(fn) {
  return `{${fn.toString().replace(/^async \(\) => /, "").replace(/^\(/, "").replace(/\$\.get\((.+?)\)/g, (_, name) => name).replace(/\$\.track_reactivity_loss\((.+?)\)\(\)/g, (_, name) => name).replace(/\)$/, "")}}`;
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/reactivity/deriveds.js
var reactivity_loss_tracker = null;
function set_reactivity_loss_tracker(v) {
  reactivity_loss_tracker = v;
}
var recent_async_deriveds = new Set;
// @__NO_SIDE_EFFECTS__
function derived(fn) {
  var flags = DERIVED | DIRTY;
  if (active_effect !== null) {
    active_effect.f |= EFFECT_PRESERVED;
  }
  const signal = {
    ctx: component_context,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals,
    f: flags,
    fn,
    reactions: null,
    mv: 0,
    rv: 0,
    v: UNINITIALIZED,
    wv: 0,
    parent: active_effect,
    ac: null
  };
  if (dev_fallback_default && tracing_mode_flag) {
    signal.created = get_error("created at");
  }
  return signal;
}
var OBSOLETE = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function async_expression(fn, label, location, onready) {
  var signal = source(UNINITIALIZED);
  signal.f |= ASYNC;
  if (dev_fallback_default)
    signal.label = label ?? stringify_derived(fn);
  var deferreds = new Set;
  var runner = current_runner;
  var resolver = runner && current_batch;
  var waiting = runner && [];
  function flush_waiting(continued = false) {
    var fns = waiting;
    if (fns === null)
      return;
    waiting = continued ? null : [];
    if (continued)
      resolver = null;
    for (const fn of fns)
      fn();
  }
  async_effect(() => {
    var effect = active_effect;
    if (dev_fallback_default) {
      reactivity_loss_tracker = { effect, effect_deps: new Set, warned: false };
    }
    var d = deferred();
    try {
      var result = fn();
      if (result === UNINITIALIZED)
        return;
      var promise = Promise.resolve(result);
      var abort_signal = abort_controller?.signal;
      promise.then((value) => {
        unset_context();
        if (!abort_signal?.aborted)
          d.resolve(value);
      }, (e) => {
        unset_context();
        if (abort_signal?.aborted || e === STALE_REACTION && runner === null) {
          return;
        }
        d.reject(e === STALE_REACTION ? OBSOLETE : e);
      });
    } catch (error) {
      d.reject(error);
    }
    if (dev_fallback_default) {
      if (reactivity_loss_tracker) {
        if (effect.deps !== null) {
          const skipped_deps = get_skipped_deps();
          for (let i = 0;i < skipped_deps; i += 1) {
            reactivity_loss_tracker.effect_deps.add(effect.deps[i]);
          }
        }
        if (new_deps !== null) {
          for (let i = 0;i < new_deps.length; i += 1) {
            reactivity_loss_tracker.effect_deps.add(new_deps[i]);
          }
        }
      }
      reactivity_loss_tracker = null;
    }
    var batch = current_batch;
    var decrement_pending = increment_pending();
    batch.async_deriveds?.get(effect)?.reject(OBSOLETE);
    deferreds.add(d);
    (batch.async_deriveds ??= new Map).set(effect, d);
    const handler = (value, error = undefined) => {
      if (dev_fallback_default) {
        invariant(view_batch === null, "Batch is currently active");
        reactivity_loss_tracker = null;
      }
      if (waiting !== null && error !== OBSOLETE) {
        resolver ??= batch;
        if (merge_target(batch) !== merge_target(resolver)) {
          waiting.push(() => {
            var obsolete = (effect.f & DESTROYED) !== 0 || (batch.linked ? batch.async_deriveds?.get(effect) !== d : !merge_target(batch).linked);
            handler(value, obsolete ? OBSOLETE : error);
          });
          return;
        }
      }
      decrement_pending();
      deferreds.delete(d);
      if (error) {
        if (waiting !== null && resolver !== null && (deferreds.size > 0 || error === OBSOLETE) && merge_target(resolver) === merge_target(batch) && merge_target(batch).async_deriveds?.get(effect) === d) {
          resolver = null;
          flush_waiting();
          return;
        } else if (error === OBSOLETE) {
          return;
        }
      }
      var same = signal.equals(value) && !error && (signal.f & ERROR_VALUE) === 0;
      merge_target(batch).capture(signal, error ?? value, same, !!error);
      if (runner !== null) {
        runner.switch(batch);
        runner.continued.push(() => flush_waiting(true));
        runner = null;
      }
      onready?.(error);
      onready = undefined;
      if (dev_fallback_default && location !== undefined && !signal.equals(value)) {
        recent_async_deriveds.add(signal);
        setTimeout(() => {
          if (recent_async_deriveds.has(signal) && (effect.f & DESTROYED) === 0) {
            await_waterfall({
              name: signal.label,
              location
            });
            recent_async_deriveds.delete(signal);
          }
        });
      }
    };
    d.promise.then(handler, (e) => handler(null, e || "unknown"));
  });
  teardown(() => {
    onready?.(OBSOLETE);
    onready = undefined;
    for (const d of deferreds) {
      d.reject(OBSOLETE);
    }
    if (waiting !== null)
      queueMicrotask(() => flush_waiting(true));
  });
  return signal;
}
function is_uninitialized(signal) {
  return (batch_values?.get(signal) ?? signal).v === UNINITIALIZED;
}
// @__NO_SIDE_EFFECTS__
function derived_safe_equal(fn) {
  const signal = derived(fn);
  signal.equals = safe_equals;
  return signal;
}
function destroy_derived_effects(derived) {
  var effects = derived.effects;
  if (effects !== null) {
    derived.effects = null;
    for (var i = 0;i < effects.length; i += 1) {
      destroy_effect(effects[i]);
    }
  }
}
var stack = [];
function execute_derived(derived) {
  var prev_active_effect = active_effect;
  var parent = derived.parent;
  if (!is_destroying_effect && parent !== null && derived.v !== UNINITIALIZED && (parent.f & (DESTROYED | INERT)) !== 0) {
    derived_inert();
    update_derived_status(derived);
    return derived.v;
  }
  if (dev_fallback_default && includes.call(stack, derived)) {
    derived_references_self();
  }
  set_active_effect(parent);
  var prev_eager_effects = eager_effects;
  if (dev_fallback_default) {
    set_eager_effects(new Set);
    stack.push(derived);
  }
  try {
    destroy_derived_effects(derived);
    return update_reaction(derived);
  } finally {
    set_active_effect(prev_active_effect);
    if (dev_fallback_default) {
      set_eager_effects(prev_eager_effects);
      stack.pop();
    }
  }
}
function update_derived(signal) {
  var derived = signal;
  if (!is_dirty(derived))
    return;
  var records = view_batch?.records;
  var record = records?.get(derived);
  var owner = record === undefined ? null : get_live_effect(derived);
  if (record !== undefined && is_current(record.deps, record.dv, owner)) {
    if (is_destroyed(owner))
      return;
    records.delete(derived);
    promote_record(derived, record);
  } else {
    execute_derived(derived);
  }
}
function get_view(derived) {
  if (!async_mode_flag)
    return derived;
  var cache = view_cache;
  var entry = cache.get(derived);
  if (entry !== undefined)
    return entry;
  if (derived_checks !== null && (derived.f & CONNECTED) === 0) {
    entry = get_view_check(derived);
    if (entry !== undefined)
      return entry;
  }
  var checks_version = derived_checks_version;
  var owner = get_live_effect(derived);
  var batch = view_batch;
  var written = batch_values.get(derived);
  var held = written ?? derived;
  var assigned = written === undefined ? (derived.f & ASSIGNED) !== 0 : written.assigned;
  var record = batch.get_record(derived);
  if (assigned && !changed_since((record ?? derived).deps, held.wv, owner)) {
    entry = held;
  } else if (record !== undefined && is_current(record.deps, record.dv, owner)) {
    entry = record;
  } else if (written === undefined && !assigned && derived.dv !== null && is_current(derived.deps, derived.dv, owner)) {
    entry = derived;
  } else {
    execute_derived(derived);
    entry = batch.records?.get(derived) ?? derived;
  }
  if (is_destroyed(owner) || checks_version !== derived_checks_version)
    return entry;
  if ((derived.f & CONNECTED) !== 0) {
    cache.set(derived, entry);
  } else if (derived_checks !== null) {
    derived_checks.set(derived, { entry, wv: entry.wv });
  }
  return entry;
}
function freeze_derived_effects(derived) {
  if (derived.effects === null)
    return;
  for (const e of derived.effects) {
    if (e.teardown || (e.f & HAS_ABORT_CONTROLLER) !== 0) {
      e.teardown?.();
      abort_all(e);
      if (e.fn !== null)
        e.teardown = noop;
      remove_reactions(e);
      destroy_effect_children(e);
    }
  }
}
function unfreeze_derived_effects(derived) {
  if (derived.effects === null)
    return;
  for (const e of derived.effects) {
    if (e.teardown && e.fn !== null) {
      update_effect(e);
    }
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/reactivity/batch.js
var first_batch = null;
var last_batch = null;
var current_batch = null;
var processing_batch = null;
var teardown_context = null;
function set_teardown_context(context) {
  teardown_context = context;
}
function push_teardown_context(values) {
  var context = teardown_context = {
    reverted_values: new Map(teardown_context?.reverted_values),
    derived_cache: null,
    parent: teardown_context
  };
  for (const [source, value] of values ?? [])
    context.reverted_values.set(source, value);
  return context;
}
function teardown_write(source, invalidate) {
  for (var context = teardown_context;context !== null; context = context.parent) {
    var values = context.reverted_values;
    if (invalidate !== undefined) {
      var previous = values.get(source);
      if (previous === undefined || previous.v === batch_value(source))
        continue;
      values.set(invalidate, {
        v: invalidate.v,
        wv: increment_write_version(),
        e: false,
        assigned: false
      });
    }
    values.delete(source);
    context.derived_cache?.clear();
  }
}
var batch_values = null;
function batch_value(source) {
  return (batch_values?.get(source) ?? source).v;
}
var view_cache = null;
var view_batch = null;
var last_scheduled_effect = null;
var rebases = new Set;
var pending_boundaries = new Set;
var is_flushing_sync = false;
var collected_effects = null;
var legacy_updates = null;
var flush_count = 0;
var source_stacks = new Set;
var mark_version = 0;
function next_mark_version() {
  return ++mark_version;
}
var uid = 1;
var last_processed = null;
var traversal_version = 0;
var active_roots_stack = [];
var active_version_stack = [];
function enqueue_detached_root(effect) {
  for (let i = active_version_stack.length - 1;i >= 0; i--) {
    if (effect.wv >= active_version_stack[i]) {
      active_roots_stack[i].push(effect);
    }
  }
}

class Batch {
  id = uid++;
  started = false;
  linked = true;
  prev = null;
  next = null;
  async_deriveds = null;
  current = new Map;
  previous = new Map;
  records = null;
  folded = [];
  #commit_callbacks = null;
  #discard_callbacks = null;
  #pending = null;
  #decremented = [];
  #deferred = null;
  #unprocessed = null;
  #scheduled = [];
  #skipped_branches = null;
  #unskipped_branches = null;
  is_fork = false;
  merged = null;
  merge_requests = null;
  #committed = false;
  #decrement_queued = false;
  constructor() {
    if (last_batch === null) {
      first_batch = last_batch = this;
    } else {
      last_batch.next = this;
      this.prev = last_batch;
    }
    last_batch = this;
  }
  #is_deferred() {
    if (!async_mode_flag)
      return false;
    if (this.is_fork)
      return true;
    if (this.#pending !== null) {
      for (const effect of this.#pending.keys()) {
        if (this.is_blocked_by(effect)) {
          return true;
        }
      }
    }
    return false;
  }
  #skips(effect) {
    if (this.#skipped_branches?.has(effect))
      return true;
    if (this.#unskipped_branches?.has(effect))
      return false;
    if ((effect.f & EFFECT_OFFSCREEN) !== 0)
      return true;
    for (var i = this.folded.length - 1;i >= 0; i--) {
      var batch = this.folded[i];
      if (batch.#skipped_branches?.has(effect))
        return true;
      if (batch.#unskipped_branches?.has(effect))
        return false;
    }
    return false;
  }
  is_skipped(effect) {
    for (var e = effect;e !== null; e = e.parent) {
      if (this.#skips(e))
        return true;
    }
    return false;
  }
  is_blocked_by(effect, root = null) {
    if (!async_mode_flag)
      return false;
    for (var e = effect;e !== null && e !== root; e = e.parent) {
      if (this.#skips(e))
        return false;
      if ((e.f & (BOUNDARY_EFFECT | DESTROYED)) === BOUNDARY_EFFECT && e.b.is_pending) {
        return false;
      }
    }
    return e === root;
  }
  is_boundary_ready(root) {
    if (!async_mode_flag)
      return true;
    for (var e = root;e !== null; e = e.parent) {
      if ((e.f & (INERT | DESTROYED)) !== 0 || this.#skips(e))
        return false;
    }
    for (var b = first_batch;b !== null; b = b.next) {
      if (b !== this && !b.#committed || b.#pending === null)
        continue;
      for (const effect of b.#pending.keys()) {
        if (this.is_blocked_by(effect, root)) {
          return false;
        }
      }
    }
    return true;
  }
  skip_effect(effect) {
    (this.#skipped_branches ??= new Set).add(effect);
    this.#unskipped_branches?.delete(effect);
  }
  unskip_effect(effect) {
    if (this.#skipped_branches?.delete(effect) || !this.#unskipped_branches?.has(effect) && ((effect.f & EFFECT_OFFSCREEN) !== 0 || async_mode_flag && this.folded.some((batch) => batch.#skipped_branches?.has(effect)))) {
      this.revalidate_branch(effect);
    }
    (this.#unskipped_branches ??= new Set).add(effect);
  }
  get has_skipped_branches() {
    return this.#skipped_branches !== null && this.#skipped_branches.size > 0;
  }
  unskip_new_effect(effect) {
    (this.#unskipped_branches ??= new Set).add(effect);
  }
  revalidate_branch(effect) {
    for (var e = effect.first;e !== null; e = e.next) {
      var flags = e.f;
      if ((flags & (DESTROYED | INERT)) === 0 && !this.#skips(e)) {
        if ((flags & (BRANCH_EFFECT | ROOT_EFFECT | EAGER_EFFECT)) === 0 && e.fn !== null) {
          this.schedule(e, MAYBE_DIRTY);
        }
        this.revalidate_branch(e);
      }
    }
  }
  #resolve(version) {
    var roots = [];
    for (const effect of this.#scheduled) {
      if ((effect.f & (DESTROYED | INERT)) !== 0 || (effect.f & (DIRTY | MAYBE_DIRTY)) === 0) {
        continue;
      }
      var e = effect;
      var covered = false;
      while (e.parent !== null) {
        e = e.parent;
        var flags = e.f;
        if ((flags & (ROOT_EFFECT | BRANCH_EFFECT)) !== 0) {
          if (e.wv === version) {
            covered = true;
            break;
          }
          e.wv = version;
        }
      }
      if (!covered) {
        roots.push(e);
      }
    }
    this.#scheduled = [];
    return roots;
  }
  #process() {
    var batch = this;
    while (batch !== null) {
      batch = batch.#process_step();
    }
  }
  #process_step() {
    current_batch = processing_batch = this;
    if (this.#pending !== null && this.#decremented.length > 0) {
      for (const effect of this.#decremented) {
        var count = this.#pending.get(effect) ?? 0;
        if (count <= 1) {
          this.#pending.delete(effect);
        } else {
          this.#pending.set(effect, count - 1);
        }
      }
      this.#decremented.length = 0;
    }
    teardown_context?.derived_cache?.clear();
    if (async_mode_flag && this.started && last_processed !== this.id) {
      this.#revalidate(this.current.keys());
    }
    this.started = true;
    last_processed = this.id;
    if (this.#unprocessed !== null) {
      for (const [e, status] of this.#unprocessed)
        this.#add(e, status);
      this.#unprocessed.clear();
    }
    if (dev_fallback_default) {
      for (const value of this.current.keys()) {
        source_stacks.add(value);
      }
    }
    this.activate();
    var effects = collected_effects = [];
    var render_effects = [];
    var updates = legacy_updates = [];
    var first_version = traversal_version + 1;
    while (this.#scheduled.length > 0) {
      if (flush_count++ > 1000) {
        this.#unlink();
        infinite_loop_guard();
      }
      var version = ++traversal_version;
      var roots = this.#resolve(version);
      active_roots_stack.push(roots);
      active_version_stack.push(version);
      try {
        for (let i = 0;i < roots.length; i++) {
          var root = roots[i];
          if ((root.f & DESTROYED) !== 0)
            continue;
          this.#traverse(root, effects, render_effects, version);
        }
      } catch (e) {
        const is_deferred = this.#is_deferred();
        if (is_deferred) {
          this.#defer_effects(render_effects);
          this.#defer_effects(effects);
          this.#defer_effects(this.#scheduled);
          this.#defer_effects(updates);
        } else {
          for (const effect of this.#scheduled) {
            set_signal_status(effect, 0);
          }
          for (const effect of updates) {
            set_signal_status(effect, 0);
          }
        }
        this.#scheduled = [];
        for (const root of roots) {
          reset_branch(root, 0);
        }
        if (!is_deferred)
          this.discard();
        throw e;
      } finally {
        active_roots_stack.pop();
        active_version_stack.pop();
      }
      if (this.#scheduled.length > 0) {
        for (const effect of render_effects)
          this.#scheduled.push(effect);
        for (const effect of effects)
          this.#scheduled.push(effect);
        render_effects.length = 0;
        effects.length = 0;
      }
    }
    current_batch = null;
    if (updates.length > 0) {
      var batch = Batch.ensure();
      for (const e of updates) {
        if ((e.f & (DIRTY | MAYBE_DIRTY)) !== 0)
          batch.schedule(e, MAYBE_DIRTY);
      }
    }
    collected_effects = null;
    legacy_updates = null;
    if (this.merge_requests !== null && this.merge_requests.size > 0) {
      const sorted = Array.from(this.merge_requests, merge_target).filter((batch) => batch !== this && batch.linked && !batch.is_fork).sort((a, b) => a.id - b.id);
      this.merge_requests.clear();
      if (sorted.length > 0) {
        this.#defer_effects(render_effects);
        this.#defer_effects(effects);
        var target = this;
        var i = sorted.length;
        while (i--) {
          var earlier = sorted[i];
          if (earlier === target)
            continue;
          earlier.#merge(target);
          target = earlier;
        }
        return target;
      }
    }
    if (async_mode_flag && this.#is_deferred()) {
      this.#defer_effects(render_effects);
      this.#defer_effects(effects);
      if (this.#skipped_branches !== null) {
        for (const e of this.#skipped_branches) {
          reset_branch(e, first_version);
        }
      }
      if (updates.length > 0) {
        return current_batch;
      }
      return null;
    }
    const earlier_batch = this.#find_earlier_batch();
    if (earlier_batch) {
      this.#defer_effects(render_effects);
      this.#defer_effects(effects);
      earlier_batch.#merge(this);
      return earlier_batch;
    }
    if (async_mode_flag && pending_boundaries.size > 0) {
      for (const boundary of pending_boundaries) {
        if (boundary.is_ready(this)) {
          boundary.reveal();
          boundary.queue_effects(effects);
        }
      }
    }
    this.#release_records(true);
    this.#run_callbacks(this.#commit_callbacks);
    var was_flushing_effects = is_flushing_effects;
    var previous_captured_writes = captured_writes;
    try {
      is_flushing_effects = true;
      var earlier_writes = flush_queued_effects(render_effects);
      if (custom_renderers_flag && before_effects !== null) {
        before_effects();
      }
      flush_queued_effects(effects, earlier_writes);
    } finally {
      is_flushing_effects = was_flushing_effects;
      captured_writes = previous_captured_writes;
    }
    this.#deferred?.resolve();
    var next_batch = current_batch;
    if (!this.#pending?.size && (this.#scheduled.length === 0 || next_batch !== null)) {
      this.#unlink();
    }
    if (async_mode_flag) {
      this.commit_writes();
    }
    if (next_batch !== null) {
      if (teardown_context !== null) {
        for (const [source, snapshot] of teardown_context.reverted_values) {
          if (next_batch.previous.get(source)?.wv !== snapshot.wv) {
            teardown_context.reverted_values.delete(source);
          }
        }
      }
    }
    return next_batch;
  }
  #revalidate(sources) {
    if (!async_mode_flag)
      return;
    var values = new Set(sources);
    var effects = new Set;
    for (const value of values) {
      var reactions = value.reactions;
      if (reactions === null)
        continue;
      for (const reaction of reactions) {
        var flags = reaction.f;
        if ((flags & DERIVED) !== 0) {
          if ((flags & (DIRTY | MAYBE_DIRTY)) === 0)
            set_signal_status(reaction, MAYBE_DIRTY);
          values.add(reaction);
          continue;
        }
        var effect = reaction;
        if (effects.has(effect))
          continue;
        effects.add(effect);
        if ((flags & (EAGER_EFFECT | INERT | DESTROYED)) === 0 && !this.is_skipped(effect)) {
          this.schedule(effect, MAYBE_DIRTY);
        }
      }
    }
  }
  #traverse(root, effects, render_effects, version) {
    root.wv = version - 1;
    var effect = root.first;
    while (effect !== null) {
      var flags = effect.f;
      var is_branch = (flags & (BRANCH_EFFECT | ROOT_EFFECT)) !== 0;
      var is_skippable_branch = is_branch && effect.wv < version;
      var skip = is_skippable_branch || (flags & (INERT | EAGER_EFFECT)) !== 0 || this.#skips(effect);
      if (!skip && effect.fn !== null) {
        if (is_branch) {
          if ((flags & ROOT_EFFECT) !== 0) {
            effect.wv = version - 1;
          }
        } else if ((flags & EFFECT) !== 0) {
          effects.push(effect);
        } else if (async_mode_flag && (flags & (BLOCK_EFFECT | ASYNC)) === 0 || (flags & EFFECT_POST_COMMIT) !== 0) {
          render_effects.push(effect);
        } else if (is_dirty(effect)) {
          update_effect(effect);
        }
        var child = effect.first;
        if (child !== null) {
          effect = child;
          continue;
        }
      }
      while (effect !== null) {
        var next = effect.next;
        if (next !== null) {
          effect = next;
          break;
        }
        effect = effect.parent;
      }
    }
  }
  #find_earlier_batch() {
    for (var batch = this.prev;batch !== null; batch = batch.prev) {
      if (!batch.is_fork && this.#intersects(batch))
        return batch;
    }
    return null;
  }
  #intersects(batch) {
    for (const source of this.current.keys()) {
      if (batch.current.has(source))
        return true;
    }
    return false;
  }
  #merge(batch) {
    if (dev_fallback_default) {
      invariant(batch.#scheduled.length === 0, "Batch has scheduled effects");
    }
    if (batch.merge_requests !== null) {
      for (const target of batch.merge_requests)
        (this.merge_requests ??= new Set).add(target);
      batch.merge_requests.clear();
    }
    for (const [source, entry] of batch.current) {
      if (!this.previous.has(source)) {
        const previous = batch.previous.get(source);
        if (previous)
          this.previous.set(source, previous);
      }
      this.current.set(source, entry);
    }
    if (async_mode_flag && batch.async_deriveds !== null) {
      this.async_deriveds ??= new Map;
      for (const [effect, deferred] of batch.async_deriveds) {
        const d = this.async_deriveds.get(effect);
        if (d && d !== deferred)
          deferred.promise.then(d.resolve, d.reject);
        this.async_deriveds.set(effect, deferred);
      }
    }
    for (const [reaction, record] of batch.records ?? []) {
      if ((reaction.f & BLOCK_EFFECT) === 0) {
        var replaced = this.records?.get(reaction);
        (this.records ??= new Map).set(reaction, record);
        batch.records?.delete(reaction);
        abort_record(reaction, replaced);
      }
    }
    if (async_mode_flag)
      batch.async_deriveds?.clear();
    if (async_mode_flag && batch.#pending !== null) {
      this.#pending ??= new Map;
      for (const [effect, count] of batch.#pending) {
        this.#pending.set(effect, (this.#pending.get(effect) ?? 0) + count);
      }
      batch.#pending.clear();
    }
    if (batch.#decremented.length > 0) {
      for (const effect of batch.#decremented) {
        this.#decremented.push(effect);
      }
      batch.#decremented.length = 0;
    }
    if (batch.#unprocessed !== null) {
      for (const [effect, status] of batch.#unprocessed) {
        this.#add_dirty_effect(effect, status);
      }
      batch.#unprocessed.clear();
    }
    const discard = () => batch.discard();
    this.oncommit(discard);
    this.ondiscard(discard);
    batch.merged = this;
    batch.#unlink();
  }
  #add_dirty_effect(effect, status) {
    if (status === DIRTY || this.#unprocessed?.get(effect) !== DIRTY) {
      (this.#unprocessed ??= new Map).set(effect, status);
    }
  }
  #defer_effects(effects) {
    for (var i = 0;i < effects.length; i += 1) {
      var effect = effects[i];
      var status = effect.f & (DIRTY | MAYBE_DIRTY);
      if (status !== 0) {
        this.#add_dirty_effect(effect, effect.dv === null ? MAYBE_DIRTY : status);
        set_signal_status(effect, 0);
      }
    }
  }
  capture(source, value, same, error = false, updated_during_traversal = null) {
    var previous = this.previous.get(source);
    var later = later_writer(this, source);
    if (previous === undefined) {
      previous = later?.previous.get(source);
      if (previous === undefined && (source.v !== UNINITIALIZED || (source.f & (DERIVED | ASYNC)) === 0)) {
        previous = {
          v: source.v,
          wv: source.wv,
          e: (source.f & ERROR_VALUE) !== 0,
          assigned: (source.f & ASSIGNED) !== 0
        };
      }
      if (previous !== undefined)
        this.previous.set(source, previous);
    }
    if (is_destroying_effect) {
      teardown_write(source);
    } else if (previous !== undefined) {
      teardown_context?.reverted_values.set(source, previous);
      teardown_context?.derived_cache?.clear();
    }
    var entry = {
      v: value,
      wv: same ? source.wv : increment_write_version(),
      e: error,
      assigned: (source.f & DERIVED) !== 0,
      async: (source.f & ASYNC) !== 0
    };
    this.current.set(source, entry);
    if (is_flushing_effects) {
      (captured_writes ??= new Set).add(source);
    }
    batch_values?.set(source, entry);
    if (same)
      invalidate_derived_checks();
    view_cache?.delete(source);
    if (!this.is_fork && later !== null)
      later.previous.set(source, entry);
    if (!this.is_fork && !same && later === null) {
      apply(source, entry);
    }
    if (!same) {
      mark_version++;
      this.mark(source, DIRTY, updated_during_traversal);
      if (dev_fallback_default && eager_effects_used && eager_effects.size > 0 && eager_effects_deferred === 0) {
        flush_eager_effects();
      }
    }
  }
  deactivate() {
    current_batch = processing_batch = view_batch = null;
    if (async_mode_flag)
      batch_values = view_cache = null;
  }
  flush() {
    var context = push_teardown_context(this.previous);
    try {
      this.#process();
      if (async_mode_flag && rebases.size > 0) {
        for (const batch of rebases) {
          rebases.delete(batch);
          if (batch.linked && !batch.#decrement_queued) {
            batch.#process();
          }
        }
      }
    } finally {
      flush_count = 0;
      last_scheduled_effect = null;
      collected_effects = null;
      legacy_updates = null;
      teardown_context = context.parent;
      this.deactivate();
      if (dev_fallback_default) {
        for (const source of source_stacks) {
          source.updated = null;
        }
        source_stacks.clear();
      }
    }
  }
  discard() {
    this.#run_callbacks(this.#discard_callbacks);
    if (async_mode_flag && this.async_deriveds !== null) {
      for (const deferred of this.async_deriveds.values()) {
        deferred.reject(OBSOLETE);
      }
    }
    this.#unlink();
    this.#deferred?.resolve();
  }
  #commit() {
    if (!async_mode_flag)
      return;
    for (let batch = first_batch;batch !== null; batch = batch.next) {
      if (batch === this)
        continue;
      var is_earlier = batch.id < this.id;
      var sources = [];
      for (const [source, entry] of this.current) {
        var own = batch.current.get(source);
        if (own !== undefined) {
          if (is_earlier && entry.v !== own.v && !own.async) {
            batch.current.set(source, entry);
          } else {
            continue;
          }
        }
        sources.push(source);
      }
      if (!batch.started || batch.current.size === 0)
        continue;
      var obsolete = true;
      for (const source of batch.current.keys()) {
        if (!this.current.has(source)) {
          obsolete = false;
          break;
        }
      }
      if (obsolete && is_earlier) {
        batch.discard();
      } else if (sources.length > 0) {
        if (dev_fallback_default) {
          invariant(batch.#scheduled.length === 0, "Batch has scheduled effects");
        }
        batch.#revalidate(sources);
        rebases.add(batch);
      }
    }
    this.current.clear();
    this.previous.clear();
  }
  commit_writes() {
    if (!async_mode_flag)
      return;
    this.#committed = true;
    this.#commit();
    if (this.linked && this.prev !== null)
      this.#move_to_front();
  }
  increment(effect) {
    if (!async_mode_flag)
      return;
    this.#pending ??= new Map;
    this.#pending.set(effect, (this.#pending.get(effect) ?? 0) + 1);
  }
  decrement(effect) {
    if (!async_mode_flag)
      return;
    this.#decremented.push(effect);
    if (this.#decrement_queued)
      return;
    this.#decrement_queued = true;
    queue_micro_task(() => {
      this.#decrement_queued = false;
      if (this.linked) {
        this.flush();
      }
    });
  }
  oncommit(fn) {
    (this.#commit_callbacks ??= new Map).set(fn, eager_block_writes?.size ? eager_block_writes : null);
  }
  ondiscard(fn) {
    (this.#discard_callbacks ??= new Map).set(fn, eager_block_writes?.size ? eager_block_writes : null);
  }
  #run_callbacks(callbacks) {
    if (callbacks === null || callbacks.size === 0)
      return;
    untrack(() => {
      for (const [fn, writes] of callbacks) {
        if (writes === null) {
          fn(this);
          continue;
        }
        var context = push_teardown_context();
        for (const [source, write] of writes) {
          if (context.reverted_values.has(source))
            context.reverted_values.set(source, write);
        }
        try {
          fn(this);
        } finally {
          teardown_context = context.parent;
        }
      }
    });
    callbacks.clear();
  }
  settled() {
    return (this.#deferred ??= deferred()).promise;
  }
  static ensure() {
    if (current_batch === null) {
      const batch = current_batch = new Batch;
      if (processing_batch === null && !is_flushing_sync) {
        queue_micro_task(() => {
          if (!batch.started) {
            batch.flush();
          }
        });
      }
    }
    return current_batch;
  }
  activate() {
    current_batch = this;
    view_batch = this;
    if (last_processed !== this.id)
      last_processed = null;
    if (!async_mode_flag)
      return;
    this.folded = [];
    if (!this.is_fork && this.prev === null && this.next === null) {
      batch_values = view_cache = null;
      return;
    }
    batch_values = new Map(this.current);
    view_cache = new Map;
    for (let batch = first_batch;batch !== null; batch = batch.next) {
      if (batch === this || batch.is_fork)
        continue;
      if (batch.id < this.id && batch.#intersects(this)) {
        this.folded.push(batch);
      } else {
        for (const [source, previous] of batch.previous) {
          if (!batch_values.has(source) && ((source.f & DERIVED) !== 0 || !source.equals(previous.v))) {
            batch_values.set(source, previous);
          }
        }
      }
    }
  }
  with_view(fn) {
    if (view_batch === this)
      return fn();
    return in_real_world(() => {
      this.activate();
      return fn();
    });
  }
  get_record(reaction) {
    var record = this.records?.get(reaction);
    if (!async_mode_flag)
      return record;
    var i = this.folded.length;
    while (record === undefined && i--) {
      record = this.folded[i].records?.get(reaction);
    }
    return record;
  }
  mark(signal, status, updated_during_traversal = null) {
    var reactions = signal.reactions;
    if (reactions === null)
      return;
    var runes = is_runes();
    var length = reactions.length;
    for (var i = 0;i < length; i++) {
      var reaction = reactions[i];
      var flags = reaction.f;
      if (!runes && reaction === active_effect)
        continue;
      var not_dirty = (flags & DIRTY) === 0;
      if (eager_effects_used && (flags & EAGER_EFFECT) !== 0) {
        if (!this.is_fork) {
          if (not_dirty) {
            set_signal_status(reaction, status);
          }
          var eager = reaction;
          if (dev_fallback_default && eager.fn !== null) {
            eager_effects.add(eager);
          } else {
            if (eager_updates.size === 0)
              queue_micro_task(eager_flush);
            eager_updates.set(eager, this);
          }
        }
      } else if ((flags & DERIVED) !== 0) {
        if (not_dirty) {
          set_signal_status(reaction, status);
        }
        var derived = reaction;
        view_cache?.delete(derived);
        if (derived.mv !== mark_version) {
          derived.mv = mark_version;
          this.mark(derived, MAYBE_DIRTY, updated_during_traversal);
        }
      } else if (not_dirty) {
        var effect = reaction;
        if ((flags & BLOCK_EFFECT) !== 0 && eager_block_effects !== null) {
          set_signal_status(effect, status);
          eager_block_effects.add(effect);
        }
        if (updated_during_traversal !== null) {
          set_signal_status(effect, status);
          updated_during_traversal.push(effect);
        } else {
          this.schedule(effect, status);
        }
      }
    }
  }
  schedule(effect, status) {
    last_scheduled_effect = effect;
    if (processing_batch === this || !this.started && !this.is_fork && effect === active_reaction) {
      this.#add(effect, status);
      return;
    }
    if (!this.started && !this.is_fork && this.prev === null && this.next === null && view_batch === null) {
      this.#add(effect, status);
      return;
    }
    if ((effect.f & REACTION_IS_UPDATING) === 0) {
      status = MAYBE_DIRTY;
    }
    this.#add_dirty_effect(effect, status);
  }
  #add(effect, status) {
    if ((effect.f & DIRTY) === 0) {
      set_signal_status(effect, status);
    }
    this.#scheduled.push(effect);
  }
  #release_records(commit = false) {
    var records = this.records;
    if (records === null)
      return;
    this.records = null;
    for (const [reaction, record] of records) {
      if ((reaction.f & (DERIVED | DESTROYED)) === 0) {
        var replaced = async_mode_flag ? (reaction.f & ASYNC) !== 0 && is_outdated(record) && !is_outdated(reaction) : false;
        if (commit && !replaced) {
          promote_record(reaction, record);
          if (async_mode_flag && (reaction.f & ASYNC) !== 0) {
            for (let b = first_batch;b !== null; b = b.next) {
              if (b !== this && !b.records?.has(reaction)) {
                b.async_deriveds?.get(reaction)?.reject(OBSOLETE);
              }
            }
          }
        }
        prune_edges(reaction);
      }
      abort_record(reaction, record);
    }
  }
  #move_to_front() {
    if (!async_mode_flag)
      return;
    var prev = this.prev;
    var first = first_batch;
    prev.next = this.next;
    if (this.next === null)
      last_batch = prev;
    else
      this.next.prev = prev;
    this.prev = null;
    this.next = first;
    first.prev = first_batch = this;
    this.id = first.id - 1;
  }
  #unlink() {
    if (!this.linked)
      return;
    var prev = this.prev;
    var next = this.next;
    if (prev === null) {
      first_batch = next;
    } else {
      prev.next = next;
    }
    if (next === null) {
      last_batch = prev;
    } else {
      next.prev = prev;
    }
    this.linked = false;
    this.#release_records();
  }
}
var before_effects = null;
function is_flush_blocked() {
  var reaction = active_reaction ?? active_effect;
  while (reaction !== null && (reaction.f & ROOT_EFFECT) !== 0) {
    reaction = reaction.parent;
  }
  return reaction !== null || collected_effects !== null || current_runner !== null || current_batch?.is_fork || is_destroying_effect;
}
function flushSync(fn) {
  if ((dev_fallback_default || async_mode_flag) && is_flush_blocked()) {
    if (dev_fallback_default)
      flush_sync_ignored();
    if (async_mode_flag)
      return fn?.();
  }
  return flush_sync(fn);
}
function flush_sync(fn) {
  var was_flushing_sync = is_flushing_sync;
  var previous_view_batch = view_batch !== current_batch ? view_batch : null;
  is_flushing_sync = true;
  try {
    var result;
    if (fn) {
      flush_sync();
      result = fn();
    }
    while (true) {
      flush_tasks();
      if (current_batch === null) {
        return result;
      }
      current_batch.flush();
    }
  } finally {
    is_flushing_sync = was_flushing_sync;
    view_batch = previous_view_batch;
  }
}
function infinite_loop_guard() {
  if (dev_fallback_default) {
    var updates = new Map;
    for (const source of current_batch.current.keys()) {
      for (const [stack, update] of source.updated ?? []) {
        var entry = updates.get(stack);
        if (!entry) {
          entry = { error: update.error, count: 0 };
          updates.set(stack, entry);
        }
        entry.count += update.count;
      }
    }
    for (const update of updates.values()) {
      if (update.error) {
        console.error(update.error);
      }
    }
  }
  try {
    effect_update_depth_exceeded();
  } catch (error) {
    if (dev_fallback_default) {
      define_property(error, "stack", { value: "" });
    }
    invoke_error_boundary(error, last_scheduled_effect);
  }
}
var is_flushing_effects = false;
var captured_writes = null;
var eager_block_effects = null;
var eager_block_writes = null;
function defer_if_pending(effect) {
  if ((effect.f & (EFFECT | REACTION_RAN)) !== EFFECT)
    return false;
  for (var boundary = effect.b;boundary !== null; boundary = boundary.parent) {
    if (boundary.is_pending) {
      boundary.defer_effect(effect);
      return true;
    }
  }
  return false;
}
function flush_queued_effects(effects, earlier_writes = null) {
  var length = effects.length;
  if (length === 0)
    return earlier_writes;
  var i = 0;
  while (i < length) {
    var effect = effects[i++];
    if ((effect.f & (DESTROYED | INERT)) === 0 && !current_batch?.is_skipped(effect) && !defer_if_pending(effect) && is_dirty(effect)) {
      eager_block_effects = new Set;
      var version = write_version;
      update_effect(effect);
      if (effect.edges === null && effect.first === null && effect.nodes === null && effect.teardown === null && effect.ac === null) {
        unlink_effect(effect);
      }
      if (eager_block_effects?.size > 0) {
        var previous_teardown_context = teardown_context;
        if (earlier_writes !== null)
          push_teardown_context(earlier_writes);
        var previous_eager_block_writes = eager_block_writes;
        eager_block_writes = new Map(earlier_writes);
        try {
          for (const e of eager_block_effects) {
            if ((e.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e))
              continue;
            const ordered_effects = [e];
            let ancestor = e.parent;
            while (ancestor !== null) {
              if (eager_block_effects.has(ancestor)) {
                eager_block_effects.delete(ancestor);
                ordered_effects.push(ancestor);
              }
              ancestor = ancestor.parent;
            }
            for (let j = ordered_effects.length - 1;j >= 0; j--) {
              const e = ordered_effects[j];
              if ((e.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e))
                continue;
              update_effect(e);
            }
          }
        } finally {
          eager_block_writes = previous_eager_block_writes;
          eager_block_effects?.clear();
          teardown_context = previous_teardown_context;
        }
      }
      if (write_version !== version && current_batch !== null && captured_writes !== null) {
        for (const value of captured_writes) {
          var write = current_batch.current.get(value);
          if (write !== undefined && write.wv > version) {
            (earlier_writes ??= new Map).set(value, write);
          }
        }
      }
    }
    captured_writes?.clear();
  }
  eager_block_effects = null;
  return earlier_writes;
}
function later_writer(batch, source) {
  var later = batch.next;
  while (later !== null && (later.is_fork || !later.current.has(source))) {
    later = later.next;
  }
  return later;
}
function apply(source, entry) {
  invalidate_derived_checks();
  source.v = entry.v;
  source.wv = entry.wv;
  source.f = entry.e ? source.f | ERROR_VALUE : source.f & ~ERROR_VALUE;
  if ((source.f & DERIVED) !== 0) {
    source.f |= ASSIGNED;
    update_derived_status(source);
  }
}
var eager_updates = new Map;
var speculating = false;
var eager_fallback = null;
function speculate(fn) {
  var previous = speculating;
  speculating = true;
  try {
    return fn();
  } catch {
    return UNINITIALIZED;
  } finally {
    speculating = previous;
  }
}
function eager_flush() {
  flushSync(() => {
    const pending = async_mode_flag && first_batch !== null;
    const updates = eager_updates;
    eager_updates = new Map;
    for (const [effect, origin] of updates) {
      const version = version_map.get(effect);
      if ((effect.f & DESTROYED) !== 0) {
        if (async_mode_flag) {
          const batch = merge_target(origin);
          if (batch.linked && batch.current.size > 0)
            increment(version);
        }
        continue;
      }
      if ((effect.f & (INERT | DIRTY)) === 0) {
        if ((effect.f & MAYBE_DIRTY) === 0)
          set_signal_status(effect, MAYBE_DIRTY);
        const dirty = pending ? speculate(() => is_dirty(effect)) : is_dirty(effect);
        if (dirty === false)
          continue;
      }
      increment(version);
    }
  });
}
var version_map = new WeakMap;
var is_eager = false;
function in_real_world(fn) {
  var previous_batch_values = batch_values;
  var previous_view_cache = view_cache;
  var previous_view_batch = view_batch;
  view_batch = null;
  if (async_mode_flag)
    batch_values = view_cache = null;
  try {
    return fn();
  } finally {
    if (async_mode_flag) {
      batch_values = previous_batch_values;
      view_cache = previous_view_cache;
    }
    view_batch = previous_view_batch;
  }
}
function reset_branch(effect, min_version) {
  if (min_version !== 0 && (effect.f & BRANCH_EFFECT) !== 0 && effect.wv < min_version) {
    return;
  }
  set_signal_status(effect, 0);
  var e = effect.first;
  while (e !== null) {
    reset_branch(e, min_version);
    e = e.next;
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dev/tracing.js
var tracing_expressions = null;
function tag(source, label) {
  source.label = label;
  tag_proxy(source.v, label);
  return source;
}
function tag_proxy(value, label) {
  var update_path;
  try {
    update_path = value?.[PROXY_PATH_SYMBOL];
  } catch {
    return value;
  }
  update_path?.call(value, label);
  return value;
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/reactivity/sources.js
var eager_effects = new Set;
function set_eager_effects(v) {
  eager_effects = v;
}
var eager_effects_deferred = 0;
function defer_eager_effects() {
  eager_effects_deferred++;
}
function flush_deferred_eager_effects() {
  if (--eager_effects_deferred === 0 && eager_effects.size > 0) {
    flush_eager_effects();
  }
}
function source(v, stack) {
  var signal = {
    f: 0,
    v,
    reactions: null,
    equals,
    rv: 0,
    wv: 0
  };
  if (dev_fallback_default && tracing_mode_flag) {
    signal.created = stack ?? get_error("created at");
    signal.updated = null;
    signal.set_during_effect = false;
    signal.trace = null;
  }
  return signal;
}
// @__NO_SIDE_EFFECTS__
function state(v, stack) {
  const s = source(v, stack);
  push_reaction_value(s);
  return s;
}
// @__NO_SIDE_EFFECTS__
function mutable_source(initial_value, immutable = false, trackable = true) {
  const s = source(initial_value);
  if (!immutable) {
    s.equals = safe_equals;
  }
  if (legacy_mode_flag && trackable && component_context !== null && component_context.l !== null) {
    (component_context.l.s ??= []).push(s);
  }
  return s;
}
function check_mutation(source) {
  if (active_reaction === null)
    return;
  var flags = eager_fallback && active_reaction === eager_fallback ? EAGER_EFFECT : active_reaction.f;
  if (((flags & EAGER_EFFECT) !== 0 || !untracking && (flags & (DERIVED | BLOCK_EFFECT | ASYNC)) !== 0) && is_runes() && (current_sources === null || !current_sources.has(source))) {
    state_unsafe_mutation();
  }
}
function set(source, value, should_proxy = false) {
  check_mutation(source);
  return unchecked_set(source, value, should_proxy);
}
function unchecked_set(source, value, should_proxy = false) {
  let new_value = should_proxy ? proxy(value) : value;
  if (dev_fallback_default) {
    tag_proxy(new_value, source.label);
  }
  return internal_set(source, new_value, legacy_updates);
}
function set_number(source, value) {
  check_mutation(source);
  return internal_set(source, value, legacy_updates);
}
function internal_set(source, value, updated_during_traversal = null) {
  var same = source.equals(value) && (source.f & ERROR_VALUE) === 0;
  var entry = batch_values?.get(source);
  if (!same || entry !== undefined && (entry.e || !source.equals.call(entry, value))) {
    var batch = Batch.ensure();
    if ((source.f & (DERIVED | DIRTY | ASSIGNED)) === (DERIVED | DIRTY)) {
      execute_derived(source);
    }
    batch.capture(source, value, same, false, updated_during_traversal);
    if (dev_fallback_default) {
      if (tracing_mode_flag || active_effect !== null) {
        source.updated ??= new Map;
        source_stacks.add(source);
        const count = (source.updated.get("")?.count ?? 0) + 1;
        source.updated.set("", { error: null, count });
        if (tracing_mode_flag || count > 5) {
          const error = get_error("updated at");
          if (error !== null) {
            let entry = source.updated.get(error.stack);
            if (!entry) {
              entry = { error, count: 0 };
              source.updated.set(error.stack, entry);
            }
            entry.count++;
          }
        }
      }
      if (active_effect !== null) {
        source.set_during_effect = true;
      }
    }
    if (is_runes() && active_effect !== null && (active_effect.f & (DIRTY | MAYBE_DIRTY | BRANCH_EFFECT | ROOT_EFFECT)) === 0) {
      record_write(source);
    }
  } else if (is_destroying_effect) {
    teardown_write(source);
  }
  return value;
}
function flush_eager_effects() {
  in_real_world(run_eager_effects);
}
function run_eager_effects() {
  for (const effect of eager_effects) {
    if ((effect.f & (DIRTY | MAYBE_DIRTY)) === 0) {
      set_signal_status(effect, MAYBE_DIRTY);
    }
    let dirty;
    try {
      dirty = is_dirty(effect);
    } catch {
      dirty = true;
    }
    if (dirty) {
      update_effect(effect);
    }
  }
  eager_effects.clear();
}
function update(source, d = 1) {
  var value = get(source);
  var result = d === 1 ? value++ : value--;
  set_number(source, value);
  return result;
}
function increment(source) {
  set_number(source, source.v + 1);
}
function unchecked_increment(source) {
  unchecked_set(source, source.v + 1);
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/proxy.js
var regex_is_valid_identifier = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function observed_value(source) {
  var entry = is_destroying_effect && !is_eager && source.wv <= teardown_version ? teardown_context?.reverted_values.get(source) : undefined;
  return (entry ?? batch_values?.get(source) ?? source).v;
}
function proxy(value) {
  if (typeof value !== "object" || value === null || STATE_SYMBOL in value || COMPONENT_SYMBOL in value) {
    return value;
  }
  const prototype = get_prototype_of(value);
  if (prototype !== object_prototype && prototype !== array_prototype) {
    return value;
  }
  var sources = new Map;
  var is_proxied_array = is_array(value);
  var version = state(0);
  var stack = dev_fallback_default && tracing_mode_flag ? get_error("created at") : null;
  var parent_version = update_version;
  var with_parent = (fn) => {
    if (update_version === parent_version) {
      return fn();
    }
    var reaction = active_reaction;
    var version = update_version;
    set_active_reaction(null);
    set_update_version(parent_version);
    var result = fn();
    set_active_reaction(reaction);
    set_update_version(version);
    return result;
  };
  var target = value;
  if (is_proxied_array) {
    sources.set("length", state(value.length, stack));
    if (dev_fallback_default) {
      target = inspectable_array(target);
    }
  }
  var path = "";
  let updating = false;
  function update_path(new_path) {
    if (updating)
      return;
    updating = true;
    path = new_path;
    tag(version, `${path} version`);
    for (const [prop, source] of sources) {
      tag(source, get_label(path, prop));
    }
    updating = false;
  }
  var initial_source = (prop, descriptor) => with_parent(() => {
    var value = descriptor?.writable ? descriptor.value : UNINITIALIZED;
    var s = state(value, stack);
    try {
      s.v = proxy(value);
    } catch {}
    if (dev_fallback_default) {
      tag(s, get_label(path, prop));
    }
    return s;
  });
  return new Proxy(target, {
    defineProperty(_, prop, descriptor) {
      if (!("value" in descriptor) || descriptor.configurable === false || descriptor.enumerable === false || descriptor.writable === false) {
        state_descriptors_fixed();
      }
      check_mutation(version);
      var s = sources.get(prop);
      if (s === undefined) {
        with_parent(() => {
          var s = state(descriptor.value, stack);
          sources.set(prop, s);
          if (dev_fallback_default && typeof prop === "string") {
            tag(s, get_label(path, prop));
          }
          return s;
        });
      } else {
        unchecked_set(s, descriptor.value, true);
      }
      return true;
    },
    deleteProperty(target, prop) {
      check_mutation(version);
      var s = sources.get(prop);
      if (s === undefined) {
        var descriptor = get_descriptor(target, prop);
        if (descriptor === undefined)
          return true;
        s = initial_source(prop, descriptor);
        sources.set(prop, s);
      } else if (batch_value(s) === UNINITIALIZED) {
        if (is_destroying_effect)
          teardown_write(s, version);
        return true;
      }
      unchecked_set(s, UNINITIALIZED);
      unchecked_increment(version);
      return true;
    },
    get(target, prop, receiver) {
      if (prop === STATE_SYMBOL) {
        return value;
      }
      if (dev_fallback_default && prop === PROXY_PATH_SYMBOL) {
        return update_path;
      }
      var s = sources.get(prop);
      if (s === undefined) {
        var exists = prop in target;
        var descriptor = exists ? get_descriptor(target, prop) : undefined;
        if (!exists || descriptor?.writable || !descriptor && active_reaction !== null) {
          s = with_parent(() => {
            var p = descriptor ? proxy(target[prop]) : UNINITIALIZED;
            var s = state(p, stack);
            if (dev_fallback_default) {
              tag(s, get_label(path, prop));
            }
            return s;
          });
          sources.set(prop, s);
        }
      }
      if (s !== undefined) {
        var v = get(s);
        if (v !== UNINITIALIZED)
          return v;
        return Reflect.get(dev_fallback_default && is_proxied_array ? inspectable_prototype : prototype, prop, receiver);
      }
      return Reflect.get(target, prop, receiver);
    },
    getOwnPropertyDescriptor(target, prop) {
      this.has?.(target, prop);
      var descriptor = Reflect.getOwnPropertyDescriptor(target, prop);
      var s = sources.get(prop);
      if (s === undefined && descriptor === undefined && active_reaction !== null) {
        s = initial_source(prop, descriptor);
        sources.set(prop, s);
      }
      if (s !== undefined) {
        var value = get(s);
        if (value === UNINITIALIZED) {
          return;
        }
        if (descriptor && "value" in descriptor) {
          descriptor.value = value;
        } else {
          return {
            enumerable: true,
            configurable: true,
            value,
            writable: true
          };
        }
      }
      return descriptor;
    },
    has(target, prop) {
      if (prop === STATE_SYMBOL) {
        return true;
      }
      var s = sources.get(prop);
      var has = s === undefined && Reflect.has(target, prop);
      if (s !== undefined || (active_effect !== null || active_reaction !== null) && (!has || get_descriptor(target, prop)?.writable)) {
        if (s === undefined) {
          s = with_parent(() => {
            var p = has ? proxy(target[prop]) : UNINITIALIZED;
            var s = state(p, stack);
            if (dev_fallback_default) {
              tag(s, get_label(path, prop));
            }
            return s;
          });
          sources.set(prop, s);
        }
        var value = get(s);
        return value !== UNINITIALIZED || prop in prototype;
      }
      return has;
    },
    set(target, prop, value, receiver) {
      check_mutation(version);
      var s = sources.get(prop);
      var descriptor = get_descriptor(target, prop);
      var has = s === undefined ? descriptor !== undefined : batch_value(s) !== UNINITIALIZED;
      if (!has && descriptor === undefined && prop in target) {
        var inherited = get_descriptor(prototype, prop) ?? get_descriptor(object_prototype, prop);
        if (!inherited?.writable || !is_extensible(target))
          return true;
      }
      if (is_proxied_array && prop === "length") {
        for (var i = value;i < batch_value(s); i += 1) {
          var other_s = sources.get(i + "");
          if (other_s === undefined && i in target) {
            other_s = initial_source(i + "", get_descriptor(target, i));
            sources.set(i + "", other_s);
          }
          if (other_s !== undefined) {
            unchecked_set(other_s, UNINITIALIZED);
          }
        }
      }
      if (s === undefined) {
        if (!has || descriptor?.writable) {
          s = initial_source(prop, descriptor);
          unchecked_set(s, proxy(value));
          sources.set(prop, s);
        }
      } else {
        var p = with_parent(() => proxy(value));
        unchecked_set(s, p);
      }
      if (descriptor?.set) {
        descriptor.set.call(receiver, value);
      }
      if (!has) {
        if (is_proxied_array && typeof prop === "string") {
          var ls = sources.get("length");
          var n = Number(prop);
          if (Number.isInteger(n) && n >= batch_value(ls)) {
            unchecked_set(ls, n + 1);
          }
        }
        unchecked_increment(version);
      }
      return true;
    },
    ownKeys(target) {
      get(version);
      var own_keys = Reflect.ownKeys(target).filter((key) => {
        var source = sources.get(key);
        return source === undefined || observed_value(source) !== UNINITIALIZED;
      });
      for (var [key, source] of sources) {
        if (observed_value(source) !== UNINITIALIZED && !has_own_property.call(target, key)) {
          own_keys.push(key);
        }
      }
      return own_keys;
    },
    setPrototypeOf() {
      state_prototype_fixed();
    }
  });
}
function get_label(path, prop) {
  if (typeof prop === "symbol")
    return `${path}[Symbol(${prop.description ?? ""})]`;
  if (regex_is_valid_identifier.test(prop))
    return `${path}.${prop}`;
  return /^\d+$/.test(prop) ? `${path}[${prop}]` : `${path}['${prop}']`;
}
function get_proxied_value(value) {
  try {
    if (value !== null && typeof value === "object" && STATE_SYMBOL in value) {
      return value[STATE_SYMBOL];
    }
  } catch {}
  return value;
}
var inspectable_prototype = dev_fallback_default ? inspectable_array(array_prototype) : array_prototype;
var ARRAY_MUTATING_METHODS = new Set([
  "copyWithin",
  "fill",
  "pop",
  "push",
  "reverse",
  "shift",
  "sort",
  "splice",
  "unshift"
]);
function inspectable_array(array) {
  return new Proxy(array, {
    get(target, prop, receiver) {
      var value = Reflect.get(target, prop, receiver);
      if (!ARRAY_MUTATING_METHODS.has(prop)) {
        return value;
      }
      return function(...args) {
        defer_eager_effects();
        try {
          return value.apply(this, args);
        } finally {
          flush_deferred_eager_effects();
        }
      };
    }
  });
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dev/equality.js
function init_array_prototype_warnings() {
  const array_prototype = Array.prototype;
  const cleanup = Array.__svelte_cleanup;
  if (cleanup) {
    cleanup();
  }
  const { indexOf, lastIndexOf, includes } = array_prototype;
  array_prototype.indexOf = function(item, from_index) {
    const index = indexOf.call(this, item, from_index);
    if (index === -1) {
      for (let i = from_index ?? 0;i < this.length; i += 1) {
        if (get_proxied_value(this[i]) === item) {
          state_proxy_equality_mismatch({ operator: "array.indexOf(...)" });
          break;
        }
      }
    }
    return index;
  };
  array_prototype.lastIndexOf = function(item, from_index) {
    const index = lastIndexOf.call(this, item, from_index ?? this.length - 1);
    if (index === -1) {
      for (let i = 0;i <= (from_index ?? this.length - 1); i += 1) {
        if (get_proxied_value(this[i]) === item) {
          state_proxy_equality_mismatch({ operator: "array.lastIndexOf(...)" });
          break;
        }
      }
    }
    return index;
  };
  array_prototype.includes = function(item, from_index) {
    const has = includes.call(this, item, from_index);
    if (!has) {
      for (let i = 0;i < this.length; i += 1) {
        if (get_proxied_value(this[i]) === item) {
          state_proxy_equality_mismatch({ operator: "array.includes(...)" });
          break;
        }
      }
    }
    return has;
  };
  Array.__svelte_cleanup = () => {
    array_prototype.indexOf = indexOf;
    array_prototype.lastIndexOf = lastIndexOf;
    array_prototype.includes = includes;
  };
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/operations.js
var $window;
var $document;
var is_firefox;
var first_child_getter = invalid_bundler_config;
var next_sibling_getter = invalid_bundler_config;
function init_operations() {
  if ($window !== undefined) {
    return;
  }
  $window = window;
  $document = document;
  var element_prototype = Element.prototype;
  var node_prototype = Node.prototype;
  var text_prototype = Text.prototype;
  first_child_getter = get_descriptor(node_prototype, "firstChild").get;
  next_sibling_getter = get_descriptor(node_prototype, "nextSibling").get;
  if (is_extensible(element_prototype)) {
    element_prototype[CLASS_CACHE] = undefined;
    element_prototype[ATTRIBUTES_CACHE] = null;
    element_prototype[STYLE_CACHE] = undefined;
    element_prototype.__e = undefined;
  }
  if (is_extensible(text_prototype)) {
    text_prototype[TEXT_CACHE] = undefined;
  }
  if (dev_fallback_default) {
    is_firefox = /Firefox/.test(navigator.userAgent);
    define_property(element_prototype, "__svelte_meta", {
      value: null,
      enumerable: false,
      writable: true,
      configurable: true
    });
    init_array_prototype_warnings();
  }
}
function create_hydration_text() {
  if (current_renderer)
    return current_renderer.createText("");
  return document.createTextNode("");
}
function create_anchor() {
  if (current_renderer)
    return current_renderer.createComment("");
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function get_first_child(node) {
  if (current_renderer)
    return current_renderer.getFirstChild(node);
  return first_child_getter.call(node);
}
// @__NO_SIDE_EFFECTS__
function get_next_sibling(node) {
  if (current_renderer)
    return current_renderer.getNextSibling(node);
  return next_sibling_getter.call(node);
}
function child(node, is_text) {
  if (!hydrating) {
    return get_first_child(node);
  }
  var child = get_first_child(hydrate_node);
  if (child === null) {
    child = append_child(hydrate_node, create_hydration_text());
  } else if (is_text && node_type(child) !== TEXT_NODE) {
    var text = create_hydration_text();
    insert_before(child, text);
    set_hydrate_node(text);
    return text;
  }
  if (is_text) {
    merge_text_nodes(child);
  }
  set_hydrate_node(child);
  return child;
}
function first_child(node, is_text = false) {
  if (!hydrating) {
    var first = get_first_child(node);
    if (is_comment(first) && get_node_value(first) === "")
      return get_next_sibling(first);
    return first;
  }
  if (is_text) {
    if (node_type(hydrate_node) !== TEXT_NODE) {
      var text = create_hydration_text();
      if (hydrate_node)
        insert_before(hydrate_node, text);
      set_hydrate_node(text);
      return text;
    }
    merge_text_nodes(hydrate_node);
  }
  return hydrate_node;
}
function only_child(node, is_text = false) {
  if (!hydrating) {
    return get_first_child(node);
  }
  var first = child(node, is_text);
  reset(node);
  return first;
}
function sibling(node, count = 1, is_text = false) {
  let next_sibling = hydrating ? hydrate_node : node;
  var last_sibling;
  while (count--) {
    last_sibling = next_sibling;
    next_sibling = get_next_sibling(next_sibling);
  }
  if (!hydrating) {
    return next_sibling;
  }
  if (is_text) {
    if (node_type(next_sibling) !== TEXT_NODE) {
      var text = create_hydration_text();
      if (next_sibling === null) {
        if (last_sibling)
          insert_after(last_sibling, text);
      } else {
        insert_before(next_sibling, text);
      }
      set_hydrate_node(text);
      return text;
    }
    merge_text_nodes(next_sibling);
  }
  set_hydrate_node(next_sibling);
  return next_sibling;
}
function clear_text_content(node) {
  if (current_renderer) {
    var child = current_renderer.getFirstChild(node);
    while (child !== null) {
      var next = current_renderer.getNextSibling(child);
      current_renderer.remove(child);
      child = next;
    }
    return;
  }
  node.textContent = "";
}
function should_defer_append() {
  if (!async_mode_flag && eager_block_writes === null)
    return false;
  var flags = active_effect.f;
  return (flags & REACTION_RAN) !== 0;
}
function create_element(tag, namespace, is) {
  if (current_renderer) {
    return current_renderer.createElement(tag);
  }
  if (namespace == null || namespace === NAMESPACE_HTML) {
    return is ? document.createElement(tag, { is }) : document.createElement(tag);
  }
  return is ? document.createElementNS(namespace, tag, { is }) : document.createElementNS(namespace, tag);
}
function create_fragment() {
  if (current_renderer)
    return current_renderer.createFragment();
  return document.createDocumentFragment();
}
function merge_text_nodes(text) {
  if (current_renderer)
    return;
  if (text.nodeValue.length < 65536) {
    return;
  }
  let next = text.nextSibling;
  while (next !== null && node_type(next) === TEXT_NODE) {
    next.remove();
    text.nodeValue += next.nodeValue;
    next = text.nextSibling;
  }
}
function is_comment(node) {
  if (current_renderer)
    return !!node && node_type(node) === COMMENT_NODE;
  return node instanceof Comment;
}
function node_type(node) {
  if (node == null)
    return;
  if (current_renderer) {
    const type = current_renderer.getNodeType(node);
    return CUSTOM_RENDERER_NODE_TYPE_MAP[type];
  }
  return node.nodeType;
}
function get_last_child(node) {
  if (current_renderer)
    return current_renderer.getLastChild(node);
  return node.lastChild;
}
function get_parent_node(node) {
  if (current_renderer)
    return current_renderer.getParent(node);
  return node.parentNode;
}
function append_child(parent, child) {
  if (current_renderer) {
    current_renderer.insert(parent, child, null);
    return child;
  }
  return parent.appendChild(child);
}
function insert_before(ref_node, new_node) {
  if (current_renderer) {
    var parent = current_renderer.getParent(ref_node);
    current_renderer.insert(parent, new_node, ref_node);
    return;
  }
  ref_node.before(new_node);
}
function insert_after(ref_node, new_node) {
  if (current_renderer) {
    var parent = current_renderer.getParent(ref_node);
    var next = current_renderer.getNextSibling(ref_node);
    current_renderer.insert(parent, new_node, next);
    return;
  }
  ref_node.after(new_node);
}
function remove_node(node) {
  if (current_renderer) {
    current_renderer.remove(node);
    return;
  }
  node.remove();
}
function remove_child(parent, child) {
  if (current_renderer) {
    current_renderer.remove(child);
    return child;
  }
  return parent.removeChild(child);
}
function set_node_value(node, value) {
  if (current_renderer) {
    current_renderer.setText(node, value);
    return;
  }
  node.nodeValue = value;
}
function get_node_value(node) {
  if (current_renderer)
    return current_renderer.getText(node);
  return node.nodeValue;
}
function set_inner_html(element, value) {
  if (current_renderer) {
    custom_renderer_unsupported_operation({ operation: "innerHTML" });
  }
  element.innerHTML = value;
}
function import_node2(node, deep) {
  if (current_renderer) {
    custom_renderer_unsupported_operation({ operation: "importNode" });
  }
  return document.importNode(node, deep);
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/error-handling.js
var adjustments = new WeakMap;
function handle_error(error) {
  var effect = active_effect;
  if (effect === null) {
    return error;
  }
  if (dev_fallback_default && error instanceof Error && !adjustments.has(error)) {
    adjustments.set(error, get_adjustments(error, effect));
  }
  if ((effect.f & REACTION_RAN) === 0 && (effect.f & EFFECT) === 0) {
    if (dev_fallback_default && !effect.parent && error instanceof Error) {
      apply_adjustments(error);
    }
    throw error;
  }
  invoke_error_boundary(error, effect);
}
function invoke_error_boundary(error, effect) {
  if (error === HYDRATION_ERROR) {
    throw error;
  }
  if (effect !== null && (effect.f & DESTROYED) !== 0) {
    return;
  }
  while (effect !== null) {
    if ((effect.f & BOUNDARY_EFFECT) !== 0 && (effect.f & (DESTROYED | DESTROYING)) === 0) {
      if ((effect.f & REACTION_RAN) === 0) {
        throw error;
      }
      try {
        effect.b.error(error);
        return;
      } catch (e) {
        error = e;
      }
    }
    effect = effect.parent;
  }
  if (dev_fallback_default && error instanceof Error) {
    apply_adjustments(error);
  }
  throw error;
}
function get_adjustments(error, effect) {
  const message_descriptor = get_descriptor(error, "message");
  if (message_descriptor && !message_descriptor.configurable)
    return;
  var indent = is_firefox ? "  " : "\t";
  var component_stack = `
${indent}in ${effect.fn?.name || "<unknown>"}`;
  var context = effect.ctx;
  while (context !== null) {
    component_stack += `
${indent}in ${context.function?.[FILENAME].split("/").pop()}`;
    context = context.p;
  }
  return {
    message: error.message + `
${component_stack}
`,
    stack: error.stack?.split(`
`).filter((line) => !line.includes("svelte/src/internal")).join(`
`)
  };
}
function apply_adjustments(error) {
  const adjusted = adjustments.get(error);
  if (adjusted) {
    define_property(error, "message", {
      value: adjusted.message
    });
    define_property(error, "stack", {
      value: adjusted.stack
    });
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/reactivity/effects.js
function push_effect(effect, parent_effect) {
  var parent_last = parent_effect.last;
  if (parent_last === null) {
    parent_effect.last = parent_effect.first = effect;
  } else {
    parent_last.next = effect;
    effect.prev = parent_last;
    parent_effect.last = effect;
  }
}
function create_effect(type, fn) {
  var parent = active_effect;
  if (dev_fallback_default) {
    while (parent !== null && (parent.f & EAGER_EFFECT) !== 0) {
      parent = parent.parent;
    }
  }
  if (parent !== null && (parent.f & INERT) !== 0) {
    type |= INERT;
  }
  var effect = {
    ctx: component_context,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: type | DIRTY | CONNECTED,
    first: null,
    fn,
    last: null,
    next: null,
    parent,
    b: parent && parent.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: current_renderer
  };
  if (dev_fallback_default) {
    effect.component_function = dev_current_component_function;
  }
  var e = effect;
  if ((type & EFFECT) !== 0) {
    if (collected_effects !== null) {
      collected_effects.push(effect);
    } else {
      Batch.ensure().schedule(effect, DIRTY);
    }
  } else if (fn !== null) {
    try {
      update_effect(effect);
    } catch (e) {
      destroy_effect(effect);
      throw e;
    }
    if (e.edges === null && e.teardown === null && e.nodes === null && e.first === e.last && (e.f & EFFECT_PRESERVED) === 0) {
      e = e.first;
      if ((type & BLOCK_EFFECT) !== 0 && (type & EFFECT_TRANSPARENT) !== 0 && e !== null) {
        e.f |= EFFECT_TRANSPARENT;
      }
    }
  }
  if (e !== null) {
    e.parent = parent;
    if (parent !== null) {
      push_effect(e, parent);
    }
    if (active_reaction !== null && (active_reaction.f & DERIVED) !== 0 && (type & ROOT_EFFECT) === 0) {
      var derived = active_reaction;
      (derived.effects ??= []).push(e);
    }
  }
  return effect;
}
function effect_tracking() {
  return active_reaction !== null && !untracking;
}
function teardown(fn) {
  const effect = create_effect(0, null);
  set_signal_status(effect, 0);
  effect.teardown = fn;
  return effect;
}
function create_user_effect(fn) {
  return create_effect(EFFECT, fn);
}
var eager_effects_used = false;
function effect_root(fn) {
  Batch.ensure();
  const effect = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
  return () => {
    destroy_effect(effect);
  };
}
function component_root(fn) {
  Batch.ensure();
  const effect = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
  return (options = {}) => {
    return new Promise((fulfil) => {
      if (options.outro) {
        pause_effect(effect, () => {
          destroy_effect(effect);
          fulfil(undefined);
        });
      } else {
        destroy_effect(effect);
        fulfil(undefined);
      }
    });
  };
}
function async_effect(fn) {
  return create_effect(ASYNC | EFFECT_PRESERVED, fn);
}
function render_effect(fn, flags = 0) {
  return create_effect(flags, fn);
}
function template_effect(fn, sync = [], async = [], blockers = []) {
  flatten(blockers, sync, async, (values) => {
    create_effect(0, () => {
      fn(...values.map(get));
    });
  });
}
function deferred_template_effect(fn, sync = [], async = [], blockers = []) {
  flatten(blockers, sync, async, (values) => {
    create_effect(EFFECT, () => fn(...values.map(get)));
  });
}
function block(fn, flags = 0) {
  var effect = create_effect(BLOCK_EFFECT | flags, fn);
  if (dev_fallback_default) {
    effect.dev_stack = dev_stack;
  }
  return effect;
}
function branch(fn) {
  return create_effect(BRANCH_EFFECT | EFFECT_PRESERVED, fn);
}
function execute_effect_teardown(effect) {
  var teardown = effect.teardown;
  if (teardown !== null) {
    effect.teardown = null;
    const previously_destroying_effect = is_destroying_effect;
    const previous_teardown_version = teardown_version;
    const previous_teardown_context = teardown_context;
    const previous_reaction = active_reaction;
    set_is_destroying_effect(true);
    set_active_reaction(null);
    try {
      teardown.call(null);
    } catch (error) {
      invoke_error_boundary(error, effect.parent);
    } finally {
      set_is_destroying_effect(previously_destroying_effect, previous_teardown_version);
      set_teardown_context(previous_teardown_context);
      set_active_reaction(previous_reaction);
    }
  }
}
function destroy_effect_children(signal, remove_dom = false, after = null) {
  var effect = after === null ? signal.first : after.next;
  if (after === null)
    signal.first = signal.last = null;
  while (effect !== null) {
    abort_all(effect);
    var next = effect.next;
    if ((effect.f & ROOT_EFFECT) !== 0) {
      if (after !== null)
        unlink_effect(effect);
      detach_root_effect(effect);
    } else {
      destroy_effect(effect, remove_dom);
    }
    effect = next;
  }
}
function destroy_block_effect_children(signal) {
  var effect = signal.first;
  while (effect !== null) {
    var next = effect.next;
    if ((effect.f & ROOT_EFFECT) !== 0) {
      unlink_effect(effect);
      detach_root_effect(effect);
    } else if ((effect.f & BRANCH_EFFECT) === 0) {
      destroy_effect(effect);
    }
    effect = next;
  }
}
function detach_root_effect(effect) {
  effect.parent = effect.prev = effect.next = null;
  enqueue_detached_root(effect);
}
function destroy_effect(effect, remove_dom = true) {
  var removed = false;
  var previous_renderer = custom_renderers_flag ? push_renderer(effect.r) : null;
  try {
    if (remove_dom && effect.nodes !== null && effect.nodes.end !== null) {
      remove_effect_dom(effect.nodes.start, effect.nodes.end);
      removed = true;
    }
    effect.f |= DESTROYING;
    destroy_effect_children(effect, remove_dom && !removed);
    remove_reactions(effect);
    var transitions = effect.nodes && effect.nodes.t;
    if (transitions !== null) {
      for (const transition of transitions) {
        transition.stop();
      }
    }
    execute_effect_teardown(effect);
  } finally {
    if (custom_renderers_flag)
      pop_renderer(previous_renderer);
  }
  effect.f ^= DESTROYING;
  effect.f |= DESTROYED;
  var parent = effect.parent;
  if (parent !== null && parent.first !== null) {
    unlink_effect(effect);
  }
  if (dev_fallback_default) {
    effect.component_function = null;
  }
  effect.next = effect.prev = effect.teardown = effect.ctx = effect.deps = effect.dv = effect.edges = effect.fn = effect.nodes = effect.ac = effect.b = effect.r = null;
}
function remove_effect_dom(node, end) {
  while (node !== null) {
    var next = node === end ? null : get_next_sibling(node);
    remove_node(node);
    node = next;
  }
}
function unlink_effect(effect) {
  var parent = effect.parent;
  var prev = effect.prev;
  var next = effect.next;
  if (prev !== null)
    prev.next = next;
  if (next !== null)
    next.prev = prev;
  if (parent !== null) {
    if (parent.first === effect)
      parent.first = next;
    if (parent.last === effect)
      parent.last = prev;
  }
}
function pause_effect(effect, callback, destroy = true) {
  var transitions = [];
  effect.f |= PAUSED;
  pause_children(effect, transitions, true);
  var fn = () => {
    if (destroy)
      destroy_effect(effect);
    if (callback)
      callback();
  };
  var remaining = transitions.length;
  if (remaining > 0) {
    var context = teardown_context;
    var check = () => {
      if (!--remaining) {
        var previous_context = teardown_context;
        try {
          if (context) {
            context.derived_cache?.clear();
            set_teardown_context(context);
          }
          fn();
        } finally {
          if (context)
            set_teardown_context(previous_context);
        }
      }
    };
    for (var transition of transitions) {
      transition.out(check);
    }
  } else {
    fn();
  }
}
function pause_children(effect, transitions, local) {
  if ((effect.f & INERT) !== 0)
    return;
  effect.f ^= INERT;
  var t = effect.nodes && effect.nodes.t;
  if (t !== null) {
    for (const transition of t) {
      if (transition.is_global || local) {
        transitions.push(transition);
      }
    }
  }
  var child = effect.first;
  while (child !== null) {
    var sibling = child.next;
    if ((child.f & (ROOT_EFFECT | EFFECT_OFFSCREEN)) === 0) {
      var transparent = (child.f & EFFECT_TRANSPARENT) !== 0 || (child.f & BRANCH_EFFECT) !== 0 && (effect.f & BLOCK_EFFECT) !== 0;
      pause_children(child, transitions, transparent ? local : false);
    }
    child = sibling;
  }
}
function resume_effect(effect) {
  if ((effect.f & (PAUSED | INERT)) === 0)
    return;
  var intro = (effect.f & EFFECT_OFFSCREEN) === 0;
  if (intro)
    effect.f &= ~PAUSED;
  resume_children(effect, true, intro);
}
function resume_children(effect, local, intro) {
  effect.f &= ~INERT;
  var needs_reveal = async_mode_flag && (effect.f & BOUNDARY_EFFECT) !== 0 && effect.b?.is_pending;
  if ((effect.f & (DIRTY | MAYBE_DIRTY)) !== 0 || needs_reveal) {
    Batch.ensure().schedule(effect, MAYBE_DIRTY);
  }
  var child = effect.first;
  while (child !== null) {
    var sibling = child.next;
    var transparent = (child.f & EFFECT_TRANSPARENT) !== 0 || (child.f & BRANCH_EFFECT) !== 0;
    if ((child.f & (PAUSED | ROOT_EFFECT | EFFECT_OFFSCREEN)) === 0) {
      resume_children(child, transparent ? local : false, intro);
    }
    child = sibling;
  }
  var t = effect.nodes && effect.nodes.t;
  if (intro && t !== null) {
    for (const transition of t) {
      if (transition.is_global || local) {
        transition.in();
      }
    }
  }
}
function move_effect(effect, fragment) {
  if (!effect.nodes)
    return;
  var previous_renderer = custom_renderers_flag ? push_renderer(effect.r) : null;
  try {
    var node = effect.nodes.start;
    var end = effect.nodes.end;
    while (node !== null) {
      var next = node === end ? null : get_next_sibling(node);
      append_child(fragment, node);
      node = next;
    }
  } finally {
    if (custom_renderers_flag)
      pop_renderer(previous_renderer);
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/legacy.js
var captured_signals = null;

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function without_reactive_context(fn) {
  var previous_reaction = active_reaction;
  var previous_effect = active_effect;
  set_active_reaction(null);
  set_active_effect(null);
  try {
    return fn();
  } finally {
    set_active_reaction(previous_reaction);
    set_active_effect(previous_effect);
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/runtime.js
var is_destroying_effect = false;
var teardown_version = 0;
function set_is_destroying_effect(value, version = write_version) {
  is_destroying_effect = value;
  teardown_version = version;
}
var teardown_run = { v: undefined, wv: 0, e: false, assigned: false };
var active_reaction = null;
var updating_reaction = null;
var untracking = false;
function set_active_reaction(reaction) {
  active_reaction = reaction;
}
var active_effect = null;
function set_active_effect(effect) {
  active_effect = effect;
}
var current_sources = null;
function push_reaction_value(value) {
  if (active_reaction !== null && (!async_mode_flag && (active_reaction.f & REACTION_IS_UPDATING) !== 0 || (active_reaction.f & DERIVED) !== 0)) {
    (current_sources ??= new Set).add(value);
  }
}
var new_deps = null;
var view_read_versions = null;
var untracked_writes = null;
function record_write(source) {
  if (updating_reaction !== null) {
    (untracked_writes ??= []).push(source);
  }
}
var write_version = 1;
var read_stack = [];
var read_start = 1;
var read_end = 1;
function get_skipped_deps() {
  return read_end - read_start - (new_deps === null ? 0 : new_deps.length);
}
var update_id = 0;
var update_version = 0;
function set_update_version(value) {
  update_version = value;
}
var checked_deps = 0;
var derived_checks = null;
var read_stamp = 0;
var derived_checks_version = 0;
function invalidate_derived_checks() {
  if (checked_deps !== 0 || batch_values !== null) {
    derived_checks?.clear();
    derived_checks_version++;
    read_stamp = next_mark_version();
  }
}
function end_derived_checks() {
  checked_deps = 0;
  derived_checks = null;
}
function get_view_check(derived) {
  if (derived_checks === null)
    return;
  var check = derived_checks.get(derived);
  if (check && check.entry.wv === check.wv)
    return check.entry;
}
function increment_write_version(is_derived = false) {
  if (!is_derived)
    invalidate_derived_checks();
  return ++write_version;
}
function version_of(signal) {
  if (batch_values === null) {
    update_derived(signal);
    return signal.wv;
  }
  if ((signal.f & DERIVED) !== 0) {
    return get_view(signal).wv;
  }
  return (batch_values.get(signal) ?? signal).wv;
}
function is_current(deps, dv, owner = null) {
  if (deps !== null) {
    if (checked_deps !== 0 && batch_values !== null) {
      checked_deps += dv.length;
      if (checked_deps > 1e5)
        derived_checks ??= new Map;
    }
    for (var i = 0;i < dv.length; i++) {
      var version = version_of(deps[i]);
      if (is_destroyed(owner))
        return true;
      if (version !== dv[i])
        return false;
    }
  }
  return true;
}
function changed_since(deps, wv, owner = null, unchanged = null) {
  if (deps !== null) {
    for (var i = 0;i < deps.length; i++) {
      if (is_destroyed(owner))
        return false;
      var dep = deps[i];
      if ((dep.f & DERIVED) === 0) {
        if (version_of(dep) > wv)
          return true;
        continue;
      }
      var run = dep;
      if (batch_values === null) {
        update_derived(dep);
      } else {
        run = get_view(dep);
      }
      if (is_destroyed(owner))
        return false;
      if (run.wv > wv) {
        var assigned = run === dep ? (dep.f & ASSIGNED) !== 0 : !("dv" in run);
        if (assigned)
          return true;
        if (unchanged === null) {
          unchanged = new Set;
        } else if (unchanged.has(run)) {
          continue;
        }
        if (changed_since(run.deps, wv, owner, unchanged)) {
          return true;
        }
        unchanged.add(run);
      }
    }
  }
  return false;
}
function run_of(reaction) {
  return (reaction.f & (BLOCK_EFFECT | ASYNC)) !== 0 && view_batch?.get_record(reaction) || reaction;
}
function get_live_effect(reaction) {
  var effect = (reaction.f & DERIVED) !== 0 ? reaction.parent : reaction;
  return is_destroyed(effect) ? null : effect;
}
function is_destroyed(effect) {
  return effect !== null && (effect.f & DESTROYED) !== 0;
}
function is_dirty(reaction) {
  var flags = reaction.f;
  if ((flags & (DIRTY | MAYBE_DIRTY)) === 0) {
    return false;
  }
  if ((flags & (DIRTY | ASSIGNED)) === DIRTY)
    return true;
  var owner = get_live_effect(reaction);
  if ((flags & ASSIGNED) !== 0) {
    if (changed_since(reaction.deps, reaction.wv, owner))
      return true;
  } else {
    var run = run_of(reaction);
    var deps = run.deps;
    var dv = run.dv;
    if (dv === null)
      return true;
    if (checked_deps !== 0 && (flags & (CONNECTED | DERIVED)) === DERIVED && batch_values === null) {
      var derived = reaction;
      var version = read_stamp;
      if (derived.mv === version)
        return false;
      if (!is_current(deps, dv, owner))
        return true;
      if (version === read_stamp && !is_destroyed(owner))
        derived.mv = version;
    } else if (!is_current(deps, dv, owner)) {
      return true;
    }
  }
  if (is_destroyed(owner))
    return false;
  if ((flags & CONNECTED) !== 0) {
    set_signal_status(reaction, 0);
  }
  return false;
}
function schedule_possible_effect_self_invalidation(value, effect, version, status = DIRTY) {
  var reactions = value.reactions;
  if (reactions === null)
    return;
  if (!async_mode_flag && current_sources !== null && current_sources.has(value)) {
    return;
  }
  for (var i = 0;i < reactions.length; i++) {
    var reaction = reactions[i];
    if ((reaction.f & DERIVED) !== 0) {
      var derived = reaction;
      if (derived.mv === version)
        continue;
      derived.mv = version;
      schedule_possible_effect_self_invalidation(derived, effect, version, MAYBE_DIRTY);
    } else if (effect === reaction) {
      Batch.ensure().schedule(effect, status);
    }
  }
}
var abort_controller = null;
var abort_signals_used = false;
function abort_signal(controller) {
  if (abort_signals_used && controller) {
    without_reactive_context(() => controller.abort(STALE_REACTION));
  }
}
function abort_record(reaction, record, rerun = false) {
  if (!abort_signals_used || !record?.ac)
    return;
  for (var b = first_batch;b !== null; b = b.next) {
    if (b.records?.get(reaction) === record && !(rerun && (b === view_batch || supersedes(current_batch, b)))) {
      return;
    }
  }
  abort_signal(record.ac);
  record.ac = null;
}
function abort_replaced(reaction, flags) {
  var batch = current_batch;
  var is_derived = (flags & DERIVED) !== 0;
  if (is_derived && is_destroying_effect && !is_eager)
    return;
  var real = batch === null || !batch.is_fork;
  abort_record(reaction, view_batch?.records?.get(reaction), true);
  if (is_derived ? batch_values === null || real && is_outdated(reaction) : real) {
    abort_signal(reaction.ac);
  }
  for (var b = first_batch;b !== null; b = b.next) {
    if (supersedes(batch, b))
      abort_record(reaction, b.records?.get(reaction), true);
  }
}
function set_global_signal(reaction) {
  abort_signal(reaction.ac);
  reaction.ac = abort_controller;
}
function is_outdated({ deps, dv }) {
  return dv === null || dv.some((version, i) => deps[i].wv !== version);
}
function supersedes(batch, other) {
  return batch !== null && !batch.is_fork && !other.is_fork && other.id < batch.id && (batch_values === null || other.previous.size === 0 || batch.folded.includes(other));
}
function abort_all(reaction) {
  if (!abort_signals_used || (reaction.f & HAS_ABORT_CONTROLLER) === 0)
    return false;
  reaction.f ^= HAS_ABORT_CONTROLLER;
  abort_signal(reaction.ac);
  reaction.ac = null;
  for (var b = first_batch;b !== null; b = b.next) {
    var record = b.records?.get(reaction);
    if (record?.ac) {
      abort_signal(record.ac);
      record.ac = null;
    }
  }
  return true;
}
function is_recorded_effect(flags) {
  if ((flags & ASYNC) === 0 && (flags & (BLOCK_EFFECT | REACTION_RAN)) !== (BLOCK_EFFECT | REACTION_RAN)) {
    return false;
  }
  return view_batch !== null && view_batch === current_batch;
}
function update_reaction(reaction) {
  const batch = current_batch;
  var previous_deps = new_deps;
  var previous_read_start = read_start;
  var previous_view_read_versions = view_read_versions;
  var previous_untracked_writes = untracked_writes;
  var previous_reaction = active_reaction;
  var previous_updating_reaction = updating_reaction;
  var previous_sources = current_sources;
  var previous_component_context = component_context;
  var previous_untracking = untracking;
  var previous_update_version = update_version;
  var flags = reaction.f;
  var deps = reaction.deps;
  read_start = read_end;
  new_deps = null;
  view_read_versions = null;
  untracked_writes = null;
  active_reaction = (flags & (BRANCH_EFFECT | ROOT_EFFECT)) === 0 ? reaction : null;
  current_sources = null;
  updating_reaction = reaction;
  set_component_context(reaction.ctx);
  untracking = false;
  update_version = ++update_id;
  var previous_abort_controller = abort_controller;
  abort_controller = null;
  if (abort_signals_used && (flags & HAS_ABORT_CONTROLLER) !== 0) {
    abort_replaced(reaction, flags);
  }
  try {
    reaction.f |= REACTION_IS_UPDATING;
    var fn = reaction.fn;
    var result = fn();
    reaction.f |= REACTION_RAN;
    update_dependencies(reaction, flags, result, false);
    if (untracked_writes !== null && is_runes() && !untracking && read_end > read_start && (reaction.f & (DERIVED | MAYBE_DIRTY | DIRTY)) === 0) {
      var version = next_mark_version();
      for (var i = 0;i < untracked_writes.length; i++) {
        schedule_possible_effect_self_invalidation(untracked_writes[i], reaction, version);
      }
    }
    if (untracked_writes !== null && previous_reaction !== null && previous_reaction === previous_updating_reaction && previous_reaction !== reaction) {
      if (previous_untracked_writes === null) {
        previous_untracked_writes = untracked_writes;
      } else {
        previous_untracked_writes.push(...untracked_writes);
      }
    }
    return result;
  } catch (error) {
    var value = error;
    try {
      if (speculating && (flags & DERIVED) !== 0)
        throw error;
      value = handle_error(error);
    } finally {
      update_dependencies(reaction, flags, value, value === error);
    }
    return value;
  } finally {
    var signal = abort_controller?.signal;
    if (abort_signals_used && batch !== null && signal !== undefined) {
      signal.addEventListener("abort", () => {
        if (current_batch !== null) {
          const target = merge_target(batch);
          if (target !== current_batch && target.linked && !target.is_fork) {
            (current_batch.merge_requests ??= new Set).add(target);
          }
        }
      });
    }
    if (new_deps !== null)
      restore_reads(new_deps, new_deps.length);
    if (deps !== null)
      restore_reads(deps, get_skipped_deps());
    reaction.f ^= REACTION_IS_UPDATING;
    read_end = read_start;
    read_start = previous_read_start;
    new_deps = previous_deps;
    view_read_versions = previous_view_read_versions;
    untracked_writes = previous_untracked_writes;
    active_reaction = previous_reaction;
    updating_reaction = previous_updating_reaction;
    current_sources = previous_sources;
    set_component_context(previous_component_context);
    untracking = previous_untracking;
    update_version = previous_update_version;
    abort_controller = previous_abort_controller;
  }
}
function restore_reads(deps, length) {
  if (read_start === 1) {
    for (let i = 0;i < length; i++)
      deps[i].rv = 0;
  } else {
    for (let i = length - 1;i >= 0; i--)
      deps[i].rv = read_stack.pop();
  }
}
function update_dependencies(reaction, flags, value, error) {
  var deps = reaction.deps;
  var length = read_end - read_start;
  var dv = reaction.dv;
  if ((reaction.f & DESTROYED) !== 0) {
    abort_signal(abort_controller);
    return;
  }
  if (abort_signals_used && abort_controller !== null && (reaction.f & HAS_ABORT_CONTROLLER) === 0) {
    abort_signal(abort_controller);
    abort_controller = null;
  }
  if ((flags & DERIVED) !== 0 && is_destroying_effect && !is_eager) {
    store_teardown_run(deps, length, flags, value, error);
    return;
  }
  if ((flags & DERIVED) !== 0 && batch_values === null && first_batch !== null && first_batch.next !== null) {
    keep_global_run(reaction, flags);
  }
  if (new_deps === null && batch_values === null && dv !== null && length === deps?.length && reaction.edges === deps && (flags & (BLOCK_EFFECT | ASYNC)) === 0) {
    for (var i = 0;i < length; i++)
      dv[i] = deps[i].wv;
    if (dv.length !== length)
      dv.length = length;
    if ((flags & DERIVED) !== 0)
      set_derived_value(reaction, value, error);
    if (abort_signals_used && (reaction.ac || abort_controller))
      set_global_signal(reaction);
    return;
  }
  update_record(reaction, flags, length, value, error);
}
function set_derived_value(derived, value, error) {
  if (speculating && error) {
    derived.dv = null;
    set_signal_status(derived, DIRTY);
    return;
  }
  var flags = derived.f & ~ASSIGNED;
  if (error || (flags & ERROR_VALUE) !== 0 || !derived.equals(value)) {
    derived.v = value;
    derived.wv = increment_write_version(true);
    flags = error ? flags | ERROR_VALUE : flags & ~ERROR_VALUE;
  }
  derived.f = flags;
  update_derived_status(derived);
}
function update_record(reaction, flags, length, value, error) {
  var should_record = is_recorded_effect(flags);
  var deps = reaction.deps;
  var read = deps;
  var skipped_deps = get_skipped_deps();
  if (new_deps !== null || skipped_deps !== deps?.length) {
    read = skipped_deps === 0 ? new_deps : deps.slice(0, skipped_deps).concat(new_deps ?? []);
  }
  var dv = (!should_record && batch_values === null ? reaction.dv : view_read_versions) ?? [];
  if (batch_values === null) {
    for (var i = 0;i < length; i++)
      dv[i] = read[i].wv;
  } else {
    for (i = 0;i < length; i++) {
      var dep = read[i];
      if ((dep.f & DERIVED) === 0) {
        dv[i] = (batch_values.get(dep) ?? dep).wv;
      } else {
        dv[i] ??= -1;
      }
    }
  }
  if (batch_values !== null && (flags & DERIVED) !== 0) {
    var derived = reaction;
    var written = batch_values.get(derived);
    should_record = written !== undefined && written.wv !== derived.wv;
    for (i = 0;!should_record && i < length; i++) {
      dep = read[i];
      should_record = dv[i] !== dep.wv || (dep.f & (DIRTY | MAYBE_DIRTY)) !== 0;
    }
    if (!should_record)
      keep_global_run(derived, flags);
  }
  if (dv.length !== length)
    dv.length = length;
  var keep = should_record || has_batch_record(reaction);
  var tracking = effect_tracking() && (reaction.f & CONNECTED) !== 0;
  var edges = reaction.edges;
  if (should_record && edges !== null) {
    if (new_deps !== null) {
      reaction.edges = edges = edges.slice();
      for (dep of new_deps) {
        if (!includes.call(edges, dep)) {
          edges.push(dep);
          if (tracking)
            (dep.reactions ??= []).push(reaction);
        }
      }
    }
  } else if (!keep && edges === deps) {
    if (edges !== null) {
      for (i = skipped_deps;i < edges.length; i++)
        remove_reaction(reaction, edges[i]);
    }
    if (tracking && new_deps !== null) {
      for (dep of new_deps)
        (dep.reactions ??= []).push(reaction);
    }
    reaction.edges = read;
  } else {
    var added = new Set(read);
    if (keep) {
      for (var b = first_batch;b !== null; b = b.next) {
        for (dep of b.records?.get(reaction)?.deps ?? [])
          added.add(dep);
      }
    }
    var next = keep ? Array.from(added) : read;
    for (dep of edges ?? []) {
      if (!added.delete(dep))
        remove_reaction(reaction, dep);
    }
    if (tracking) {
      for (dep of added)
        (dep.reactions ??= []).push(reaction);
    }
    reaction.edges = next;
  }
  if (should_record) {
    var batch = view_batch;
    (batch.records ??= new Map).set(reaction, (flags & DERIVED) !== 0 ? {
      deps: read,
      dv,
      v: value,
      e: error,
      wv: derived_version(reaction, batch, value, error),
      ac: abort_controller
    } : { deps: read, dv, ac: abort_controller });
  } else {
    reaction.deps = read;
    reaction.dv = dv;
    if (abort_signals_used && (reaction.ac || abort_controller))
      set_global_signal(reaction);
    if ((flags & DERIVED) !== 0) {
      set_derived_value(reaction, value, error);
      view_batch?.records?.delete(reaction);
    }
  }
}
function keep_global_run(derived, flags) {
  var dv = derived.dv;
  if (dv === null || dv.length === 0 || (flags & ASSIGNED) !== 0) {
    return;
  }
  var record;
  var ac = abort_signals_used ? derived.ac : null;
  var live = ac !== null && current_batch !== null && current_batch.is_fork && !ac.signal.aborted;
  for (var batch = first_batch;batch !== null; batch = batch.next) {
    if (batch !== view_batch && !batch.records?.has(derived)) {
      if (ac === null || live || supersedes(current_batch, batch)) {
        record ??= {
          deps: derived.deps,
          dv: dv.slice(),
          v: derived.v,
          wv: derived.wv,
          e: (flags & ERROR_VALUE) !== 0
        };
        (batch.records ??= new Map).set(derived, record);
      }
    }
  }
  if (live && record !== undefined) {
    record.ac = ac;
    derived.ac = null;
  }
}
function derived_version(derived, batch, value, error) {
  if (!async_mode_flag)
    return derived.wv;
  if (!error) {
    var previous = batch.get_record(derived);
    if (previous !== undefined && !previous.e && derived.equals.call(previous, value)) {
      return previous.wv;
    }
    if ((derived.f & ERROR_VALUE) === 0 && derived.equals(value))
      return derived.wv;
  }
  return increment_write_version(true);
}
function promote_record(reaction, record) {
  reaction.deps = record.deps;
  reaction.dv = (reaction.f & DERIVED) !== 0 ? record.dv.slice() : record.dv;
  if ((reaction.f & DERIVED) !== 0) {
    var derived = reaction;
    derived.v = record.v;
    derived.wv = record.wv;
    derived.f = (record.e ? derived.f | ERROR_VALUE : derived.f & ~ERROR_VALUE) & ~ASSIGNED;
    update_derived_status(derived);
  }
  if (abort_signals_used)
    abort_signal(reaction.ac);
  reaction.ac = record.ac ?? null;
  record.ac = null;
}
function has_batch_record(reaction) {
  for (var batch = first_batch;batch !== null; batch = batch.next) {
    if (batch.records?.has(reaction))
      return true;
  }
  return false;
}
function prune_edges(effect) {
  var edges = effect.edges;
  var deps = effect.deps;
  if (edges === deps || has_batch_record(effect))
    return;
  for (var dep of edges) {
    if (deps === null || !includes.call(deps, dep))
      remove_reaction(effect, dep);
  }
  effect.edges = deps;
}
function add_reaction(signal, reaction) {
  var reactions = signal.reactions ??= [];
  if (!includes.call(reactions, reaction))
    reactions.push(reaction);
}
function remove_reaction(signal, dependency) {
  let reactions = dependency.reactions;
  if (reactions !== null) {
    var index = index_of.call(reactions, signal);
    if (index !== -1) {
      var new_length = reactions.length - 1;
      if (new_length === 0) {
        reactions = dependency.reactions = null;
      } else {
        reactions[index] = reactions[new_length];
        reactions.pop();
      }
    }
  }
  if (reactions === null && (dependency.f & DERIVED) !== 0 && (new_deps === null || !includes.call(new_deps, dependency))) {
    var derived = dependency;
    if ((derived.f & CONNECTED) !== 0) {
      derived.f ^= CONNECTED;
      view_cache?.delete(derived);
    }
    if (derived.v !== UNINITIALIZED) {
      update_derived_status(derived);
    }
    if (abort_signals_used && abort_all(derived)) {
      invalidate_derived_checks();
      set_signal_status(derived, DIRTY);
      derived.dv = null;
      for (var b = first_batch;b !== null; b = b.next)
        b.records?.delete(derived);
      view_cache?.delete(derived);
    }
    freeze_derived_effects(derived);
    remove_reactions(derived);
  }
}
function remove_reactions(signal) {
  var dependencies = signal.edges;
  if (dependencies === null)
    return;
  for (var i = 0;i < dependencies.length; i++) {
    remove_reaction(signal, dependencies[i]);
  }
}
function update_effect(effect) {
  var flags = effect.f;
  if ((flags & DESTROYED) !== 0) {
    return;
  }
  set_signal_status(effect, 0);
  var previous_effect = active_effect;
  active_effect = effect;
  var previous_renderer = custom_renderers_flag ? push_renderer(effect.r) : null;
  if (dev_fallback_default) {
    var previous_component_fn = dev_current_component_function;
    set_dev_current_component_function(effect.component_function);
    var previous_stack = dev_stack;
    set_dev_stack(effect.dev_stack ?? dev_stack);
  }
  try {
    if ((flags & (BLOCK_EFFECT | MANAGED_EFFECT)) !== 0) {
      destroy_block_effect_children(effect);
    } else {
      destroy_effect_children(effect);
    }
    execute_effect_teardown(effect);
    if ((effect.f & DESTROYED) !== 0)
      return;
    var teardown = update_reaction(effect);
    effect.teardown = typeof teardown === "function" ? teardown : null;
    if ((flags & (BRANCH_EFFECT | ROOT_EFFECT)) === 0) {
      effect.wv = write_version;
    }
    if (dev_fallback_default && tracing_mode_flag && (effect.f & DIRTY) !== 0 && effect.edges !== null) {
      for (var dep of effect.edges) {
        if (dep.set_during_effect) {
          dep.wv = increment_write_version();
          dep.set_during_effect = false;
        }
      }
    }
  } finally {
    active_effect = previous_effect;
    if (custom_renderers_flag)
      pop_renderer(previous_renderer);
    if (dev_fallback_default) {
      set_dev_current_component_function(previous_component_fn);
      set_dev_stack(previous_stack);
    }
  }
}
function get(signal) {
  var flags = signal.f;
  var is_derived = (flags & DERIVED) !== 0;
  var should_connect = false;
  captured_signals?.add(signal);
  var late_reader = null;
  var tracked = false;
  if (active_reaction !== null && !untracking) {
    var destroyed = active_effect !== null && (active_effect.f & DESTROYED) !== 0;
    if (!destroyed && (current_sources === null || !current_sources.has(signal))) {
      should_connect = is_derived && (signal.f & CONNECTED) === 0 && (active_reaction.f & CONNECTED) !== 0;
      var deps = active_reaction.deps;
      if ((active_reaction.f & REACTION_IS_UPDATING) !== 0) {
        if (signal.rv < read_start) {
          if (read_start !== 1)
            read_stack.push(signal.rv);
          signal.rv = read_end++;
          if (new_deps !== null) {
            new_deps.push(signal);
          } else if (deps === null || deps[signal.rv - read_start] !== signal) {
            new_deps = [signal];
          }
        }
        tracked = true;
      } else {
        late_reader = active_reaction;
        var edges = active_reaction.edges;
        if (edges === null || !includes.call(edges, signal)) {
          active_reaction.edges = edges === null ? [signal] : [...edges, signal];
        }
        add_reaction(signal, active_reaction);
      }
    }
  }
  if (dev_fallback_default) {
    if (!untracking && view_batch === null && reactivity_loss_tracker && !reactivity_loss_tracker.warned && (active_reaction === null || (active_reaction.f & REACTION_IS_UPDATING) === 0) && (reactivity_loss_tracker.effect.f & REACTION_IS_UPDATING) === 0 && !reactivity_loss_tracker.effect_deps.has(signal)) {
      reactivity_loss_tracker.warned = true;
      await_reactivity_loss({ name: signal.label });
      var trace = get_error("traced at");
      if (trace)
        console.warn(trace);
    }
    recent_async_deriveds.delete(signal);
    if (tracing_mode_flag && !untracking && tracing_expressions !== null && active_reaction !== null && tracing_expressions.reaction === active_reaction) {
      if (signal.trace) {
        signal.trace();
      } else {
        trace = get_error("traced at");
        if (trace) {
          var entry = tracing_expressions.entries.get(signal);
          if (entry === undefined) {
            entry = { traces: [] };
            tracing_expressions.entries.set(signal, entry);
          }
          var last = entry.traces[entry.traces.length - 1];
          if (trace.stack !== last?.stack) {
            entry.traces.push(trace);
          }
        }
      }
    }
  }
  if (is_destroying_effect && !is_eager) {
    var held = teardown_view(signal);
    if (held !== undefined) {
      if (held.e)
        throw held.v;
      return held.v;
    }
  }
  var view;
  if (is_derived) {
    var derived = signal;
    var is_new = (flags & REACTION_RAN) === 0 && derived.edges === null;
    if (should_connect) {
      derived.f |= CONNECTED;
    }
    if ((flags & CONNECTED) === 0 && !is_new) {
      var outermost = checked_deps === 0;
      if (outermost) {
        checked_deps = 1;
        read_stamp = next_mark_version();
      }
      try {
        if (batch_values === null) {
          update_derived(derived);
        } else {
          view = get_view(derived);
        }
      } finally {
        if (outermost)
          end_derived_checks();
        if (should_connect) {
          unfreeze_derived_effects(derived);
          reconnect(derived);
        }
      }
    } else if (batch_values === null) {
      update_derived(derived);
    } else {
      view = get_view(derived);
    }
    if (view !== undefined && tracked) {
      var index = signal.rv - read_start;
      var versions = view_read_versions ??= new Array(index + 1);
      var seen = versions[index];
      if (seen === undefined)
        versions[index] = view.wv;
      else if (seen !== view.wv)
        versions[index] = -1;
    }
  } else if (batch_values !== null) {
    view = batch_values.get(signal);
  }
  if (late_reader !== null) {
    record_late_read(late_reader, signal, view === undefined ? signal.wv : view.wv);
  }
  if (view !== undefined && view !== signal) {
    if (view.e)
      throw view.v;
    return view.v;
  }
  if ((signal.f & ERROR_VALUE) !== 0) {
    throw signal.v;
  }
  return signal.v;
}
function record_late_read(reaction, signal, version) {
  var run = run_of(reaction);
  var deps = run.deps;
  if (run.dv !== null && (deps === null || !includes.call(deps, signal))) {
    run.deps = deps === null ? [signal] : [...deps, signal];
    run.dv.push(version);
  }
}
function reconnect(derived) {
  derived.f |= CONNECTED;
  if (derived.edges === null)
    return;
  for (const dep of derived.edges) {
    add_reaction(dep, derived);
    if ((dep.f & DERIVED) !== 0 && (dep.f & CONNECTED) === 0) {
      unfreeze_derived_effects(dep);
      reconnect(dep);
    }
  }
}
function store_teardown_run(deps, length, flags, value, error) {
  var wv = 0;
  var skipped_deps = get_skipped_deps();
  for (var i = 0;i < length; i++) {
    var dep = i < skipped_deps ? deps[i] : new_deps[i - skipped_deps];
    wv = Math.max(wv, teardown_version_of(dep));
  }
  teardown_run = {
    v: value,
    wv,
    e: error,
    assigned: (flags & ASSIGNED) !== 0
  };
}
function teardown_view(signal) {
  var written = signal.wv > teardown_version ? undefined : teardown_context?.reverted_values.get(signal);
  if ((signal.f & DERIVED) === 0)
    return written;
  var derived = signal;
  var cache = (teardown_context ?? push_teardown_context()).derived_cache ??= new Map;
  var record = cache.get(derived);
  if (record !== undefined)
    return record;
  var held = written ?? batch_values?.get(derived);
  var assigned = held === undefined ? (derived.f & ASSIGNED) !== 0 : held.assigned;
  var dv = held === undefined && !assigned ? derived.dv : null;
  var deps = derived.deps ?? [];
  var holds = assigned || dv !== null;
  var length = dv?.length ?? deps.length;
  held ??= {
    v: derived.v,
    wv: derived.wv,
    e: (derived.f & ERROR_VALUE) !== 0,
    assigned: (derived.f & ASSIGNED) !== 0
  };
  for (var i = 0;holds && i < length; i++) {
    var version = teardown_version_of(deps[i]);
    holds = dv === null ? version <= held.wv : version === dv[i];
  }
  if (holds) {
    record = held;
  } else {
    execute_derived(derived);
    record = teardown_run;
    if (held.wv < record.wv && !held.e && !record.e && derived.equals.call(held, record.v)) {
      record.wv = held.wv;
    }
  }
  cache.set(derived, record);
  return record;
}
function teardown_version_of(signal) {
  return (teardown_view(signal) ?? batch_values?.get(signal) ?? signal).wv;
}
function untrack(fn) {
  var previous_untracking = untracking;
  try {
    untracking = true;
    return fn();
  } finally {
    untracking = previous_untracking;
  }
}
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/utils.js
var DOM_BOOLEAN_ATTRIBUTES = [
  "allowfullscreen",
  "async",
  "autofocus",
  "autoplay",
  "checked",
  "controls",
  "default",
  "disabled",
  "formnovalidate",
  "indeterminate",
  "inert",
  "ismap",
  "loop",
  "multiple",
  "muted",
  "nomodule",
  "novalidate",
  "open",
  "playsinline",
  "readonly",
  "required",
  "reversed",
  "seamless",
  "selected",
  "webkitdirectory",
  "defer",
  "disablepictureinpicture",
  "disableremoteplayback"
];
var DOM_PROPERTIES = [
  ...DOM_BOOLEAN_ATTRIBUTES,
  "formNoValidate",
  "isMap",
  "noModule",
  "playsInline",
  "readOnly",
  "value",
  "volume",
  "defaultValue",
  "defaultChecked",
  "srcObject",
  "noValidate",
  "allowFullscreen",
  "disablePictureInPicture",
  "disableRemotePlayback"
];
var PASSIVE_EVENTS = ["touchstart", "touchmove"];
function is_passive_event(name) {
  return PASSIVE_EVENTS.includes(name);
}
var STATE_CREATION_RUNES = [
  "$state",
  "$state.raw",
  "$state.deep",
  "$derived",
  "$derived.deep",
  "$derived.by"
];
var RUNES = [
  ...STATE_CREATION_RUNES,
  "$state.eager",
  "$state.snapshot",
  "$props",
  "$props.id",
  "$bindable",
  "$effect",
  "$effect.pre",
  "$effect.tracking",
  "$effect.root",
  "$effect.pending",
  "$inspect",
  "$inspect().with",
  "$inspect.trace",
  "$host"
];
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dev/css.js
var all_styles = new Map;
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/elements/events.js
var event_symbol = Symbol("events");
var propagation_stopped_at = Symbol("propagation stopped at");
var all_registered_events = new Set;
var root_event_handles = new Set;
function delegated(event_name, element, handler) {
  (element[event_symbol] ??= {})[event_name] = handler;
}
function delegate(events) {
  for (var i = 0;i < events.length; i++) {
    all_registered_events.add(events[i]);
  }
  for (var fn of root_event_handles) {
    fn(events);
  }
}
var delegated_listeners = new Map;
function listen_to_delegated_events(target) {
  var registered_events = new Set;
  var event_handle = (events) => {
    for (var i = 0;i < events.length; i++) {
      var event_name = events[i];
      if (registered_events.has(event_name))
        continue;
      registered_events.add(event_name);
      var passive = is_passive_event(event_name);
      for (const node of [target, document]) {
        var counts = delegated_listeners.get(node);
        if (counts === undefined) {
          counts = new Map;
          delegated_listeners.set(node, counts);
        }
        var count = counts.get(event_name);
        if (count === undefined) {
          node.addEventListener(event_name, handle_event_propagation, { passive });
          counts.set(event_name, 1);
        } else {
          counts.set(event_name, count + 1);
        }
      }
    }
  };
  event_handle(array_from(all_registered_events));
  root_event_handles.add(event_handle);
  return () => {
    for (var event_name of registered_events) {
      for (const node of [target, document]) {
        var counts = delegated_listeners.get(node);
        var count = counts.get(event_name);
        if (--count == 0) {
          node.removeEventListener(event_name, handle_event_propagation);
          counts.delete(event_name);
          if (counts.size === 0) {
            delegated_listeners.delete(node);
          }
        } else {
          counts.set(event_name, count);
        }
      }
    }
    root_event_handles.delete(event_handle);
  };
}
var last_propagated_event = null;
var last_propagated_event_clear_scheduled = false;
function handle_event_propagation(event) {
  var handler_element = this;
  var was_stopped = event.cancelBubble;
  if (was_stopped && event[propagation_stopped_at] === handler_element)
    return;
  if (!was_stopped) {
    delete event[propagation_stopped_at];
  }
  var owner_document = handler_element.ownerDocument;
  var event_name = event.type;
  var path = event.composedPath?.() || [];
  var current_target = path[0] || event.target;
  last_propagated_event = event;
  if (!last_propagated_event_clear_scheduled) {
    last_propagated_event_clear_scheduled = true;
    setTimeout(() => {
      last_propagated_event_clear_scheduled = false;
      last_propagated_event = null;
    });
  }
  var path_idx = 0;
  var handled_at = last_propagated_event === event && event[event_symbol];
  if (handled_at) {
    var at_idx = path.indexOf(handled_at);
    if (at_idx !== -1 && (handler_element === document || handler_element === window)) {
      event[event_symbol] = handler_element;
      return;
    }
    var handler_idx = path.indexOf(handler_element);
    if (handler_idx === -1) {
      return;
    }
    if (at_idx <= handler_idx) {
      path_idx = at_idx;
    }
  }
  current_target = path[path_idx] || event.target;
  if (current_target === handler_element)
    return;
  define_property(event, "currentTarget", {
    configurable: true,
    get() {
      return current_target || owner_document;
    }
  });
  var previous_reaction = active_reaction;
  var previous_effect = active_effect;
  set_active_reaction(null);
  set_active_effect(null);
  try {
    var throw_error;
    var other_errors = [];
    while (current_target !== null) {
      if (current_target === handler_element)
        break;
      try {
        var delegated = current_target[event_symbol]?.[event_name];
        if (delegated != null && (!current_target.disabled || event.target === current_target)) {
          delegated.call(current_target, event);
        }
      } catch (error) {
        if (throw_error) {
          other_errors.push(error);
        } else {
          throw_error = error;
        }
      }
      if (event.cancelBubble) {
        if (!was_stopped) {
          event[propagation_stopped_at] = handler_element;
        }
        break;
      }
      path_idx++;
      current_target = path_idx < path.length ? path[path_idx] : null;
    }
    if (throw_error) {
      for (let error of other_errors) {
        queueMicrotask(() => {
          throw error;
        });
      }
      throw throw_error;
    }
  } finally {
    current_target = null;
    event[event_symbol] = handler_element;
    delete event.currentTarget;
    set_active_reaction(previous_reaction);
    set_active_effect(previous_effect);
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/reconciler.js
var policy = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
  createHTML: (html) => {
    return html;
  }
});
function create_trusted_html(html) {
  return policy?.createHTML(html) ?? html;
}
function create_fragment_from_html(html) {
  var elem = create_element("template");
  set_inner_html(elem, create_trusted_html(html.replaceAll("<!>", "<!---->")));
  return elem.content;
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/template.js
function assign_nodes(start, end) {
  var effect = active_effect;
  if (effect.nodes === null) {
    effect.nodes = { start, end, a: null, t: null };
  }
}
// @__NO_SIDE_EFFECTS__
function from_html(content, flags) {
  var is_fragment = (flags & TEMPLATE_FRAGMENT) !== 0;
  var node;
  var has_start = !content.startsWith("<!>");
  return () => {
    if (hydrating) {
      assign_nodes(hydrate_node, null);
      return hydrate_node;
    }
    if (node === undefined) {
      node = create_fragment_from_html(has_start ? content : "<!>" + content);
      if (!is_fragment)
        node = get_first_child(node);
    }
    var clone = import_node2(node, true);
    if (is_fragment) {
      var start = get_first_child(clone);
      var end = get_last_child(clone);
      assign_nodes(start, end);
    } else {
      assign_nodes(clone, clone);
    }
    return clone;
  };
}
function append(anchor, dom) {
  if (hydrating) {
    var effect = active_effect;
    if ((effect.f & REACTION_RAN) === 0 || effect.nodes.end === null) {
      effect.nodes.end = hydrate_node;
    }
    hydrate_next();
    return;
  }
  if (anchor === null) {
    return;
  }
  insert_before(anchor, dom);
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var flags = EFFECT_TRANSPARENT | EFFECT_PRESERVED;
var boundaries_used = false;
class Boundary {
  parent;
  is_pending = false;
  transform_error;
  #anchor;
  #hydrate_open = hydrating ? hydrate_node : null;
  #props;
  #children;
  #effect;
  #main_effect = null;
  #pending_effect = null;
  #failed_effect = null;
  #offscreen_fragment = null;
  local_pending_count = 0;
  #pending_count_update_queued = false;
  #effects = [];
  effect_pending = null;
  effect_pending_subscriber = null;
  constructor(node, props, children, transform_error) {
    this.#anchor = node;
    this.#props = props;
    this.#children = (anchor) => {
      var effect = active_effect;
      effect.b = this;
      effect.f |= BOUNDARY_EFFECT;
      children(anchor);
    };
    this.parent = active_effect.b;
    this.transform_error = transform_error ?? this.parent?.transform_error ?? ((e) => e);
    this.#effect = block(() => {
      if (hydrating) {
        const comment_data = read_hydration_instruction(this.#hydrate_open);
        hydrate_next();
        const server_rendered_pending = async_mode_flag && comment_data === HYDRATION_START_ELSE;
        const server_rendered_failed = comment_data.startsWith(HYDRATION_START_FAILED);
        if (server_rendered_failed) {
          const serialized_error = JSON.parse(comment_data.slice(HYDRATION_START_FAILED.length));
          this.#hydrate_failed_content(serialized_error);
        } else if (server_rendered_pending) {
          this.#hydrate_pending_content();
        } else {
          this.#hydrate_resolved_content();
        }
      } else {
        this.#render();
      }
      if (async_mode_flag && props.pending) {
        return () => {
          pending_boundaries.delete(this);
        };
      }
    }, flags);
    if (hydrating) {
      this.#anchor = hydrate_node;
    }
  }
  #hydrate_resolved_content() {
    var was_hydrating = hydrating;
    try {
      this.#main_effect = branch(() => this.#children(this.#anchor));
    } catch (error) {
      if (was_hydrating)
        set_hydrating(true);
      this.error(error);
    }
  }
  #hydrate_failed_content(error) {
    const failed = this.#props.failed;
    const { reset, invoke_onerror } = this.#create_reset(error);
    queue_micro_task(invoke_onerror);
    if (!failed)
      return;
    this.#failed_effect = branch(() => {
      failed(this.#anchor, () => error, () => reset);
    });
  }
  #create_reset(error) {
    var did_reset = false;
    var calling_on_error = false;
    const reset = () => {
      if (this.#is_destroyed())
        return;
      if (did_reset) {
        svelte_boundary_reset_noop();
        return;
      }
      did_reset = true;
      if (calling_on_error) {
        svelte_boundary_reset_onerror();
      }
      if (this.#failed_effect !== null) {
        pause_effect(this.#failed_effect, () => {
          this.#failed_effect = null;
        });
      }
      this.#run(() => {
        this.#render();
      });
    };
    const invoke_onerror = () => {
      if (this.#is_destroyed())
        return;
      try {
        calling_on_error = true;
        this.#props.onerror?.(error, reset);
        calling_on_error = false;
      } catch (err) {
        invoke_error_boundary(err, this.#effect && this.#effect.parent);
      }
    };
    return { reset, invoke_onerror };
  }
  #is_destroyed() {
    return (this.#effect.f & (DESTROYED | DESTROYING)) !== 0;
  }
  #hydrate_pending_content() {
    const pending = this.#props.pending;
    if (!async_mode_flag || !pending)
      return;
    this.is_pending = true;
    this.#pending_effect = branch(() => pending(this.#anchor));
    queue_micro_task(() => {
      if (this.#is_destroyed())
        return;
      var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
      var fragment = this.#offscreen_fragment = create_fragment();
      var anchor = create_anchor();
      append_child(fragment, anchor);
      try {
        this.#main_effect = this.#run(() => branch(() => this.#children(anchor)));
        var batch = Batch.ensure();
        if (!async_mode_flag || this.is_ready(batch)) {
          this.reveal();
        } else {
          pending_boundaries.add(this);
        }
      } catch (error) {
        try {
          this.error(error);
        } catch (error) {
          invoke_error_boundary(error, this.#effect.parent);
        }
      } finally {
        if (custom_renderers_flag)
          pop_renderer(previous_renderer);
      }
    });
  }
  #render() {
    try {
      this.local_pending_count = 0;
      this.#main_effect = branch(() => {
        this.#children(this.#anchor);
      });
      const pending = async_mode_flag ? this.#props.pending : undefined;
      var batch = Batch.ensure();
      if (pending && !this.is_ready(batch)) {
        this.is_pending = true;
        var fragment = this.#offscreen_fragment = create_fragment();
        move_effect(this.#main_effect, fragment);
        this.#pending_effect = branch(() => pending(this.#anchor));
        pending_boundaries.add(this);
      }
    } catch (error) {
      this.error(error);
    }
  }
  defer_effect(effect) {
    this.#effects.push(effect);
  }
  #run(fn) {
    var previous_effect = active_effect;
    var previous_reaction = active_reaction;
    var previous_ctx = component_context;
    set_active_effect(this.#effect);
    set_active_reaction(this.#effect);
    set_component_context(this.#effect.ctx);
    var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
    try {
      return Batch.ensure().with_view(fn);
    } finally {
      set_active_effect(previous_effect);
      set_active_reaction(previous_reaction);
      set_component_context(previous_ctx);
      if (custom_renderers_flag)
        pop_renderer(previous_renderer);
    }
  }
  is_ready(batch) {
    return batch.is_boundary_ready(this.#main_effect);
  }
  reveal() {
    this.is_pending = false;
    if (async_mode_flag)
      pending_boundaries.delete(this);
    if (this.#pending_effect) {
      pause_effect(this.#pending_effect, () => {
        this.#pending_effect = null;
      });
    }
    if (this.#offscreen_fragment) {
      var previous_renderer = custom_renderers_flag ? push_renderer(this.#effect.r) : null;
      try {
        insert_before(this.#anchor, this.#offscreen_fragment);
        this.#offscreen_fragment = null;
      } finally {
        if (custom_renderers_flag)
          pop_renderer(previous_renderer);
      }
    }
  }
  queue_effects(queue) {
    for (const effect of this.#effects) {
      set_signal_status(effect, DIRTY);
      queue.push(effect);
    }
    this.#effects.length = 0;
  }
  update_effect_pending(d) {
    if (!async_mode_flag)
      return;
    this.local_pending_count += d;
    if (!this.effect_pending || this.#pending_count_update_queued)
      return;
    this.#pending_count_update_queued = true;
    queue_micro_task(() => {
      this.#pending_count_update_queued = false;
      if (this.effect_pending) {
        internal_set(this.effect_pending, this.local_pending_count);
      }
    });
  }
  error(error) {
    if (error === HYDRATION_ERROR) {
      throw error;
    }
    if (!boundaries_used || !this.#props.onerror && !this.#props.failed) {
      throw error;
    }
    if (async_mode_flag && current_batch?.is_fork) {
      if (this.#main_effect)
        current_batch.skip_effect(this.#main_effect);
      if (this.#pending_effect)
        current_batch.skip_effect(this.#pending_effect);
      if (this.#failed_effect)
        current_batch.skip_effect(this.#failed_effect);
      current_batch.oncommit(() => {
        if (!this.#is_destroyed())
          this.#handle_error(error);
      });
    } else {
      this.#handle_error(error);
    }
  }
  #handle_error(error) {
    if (!boundaries_used)
      return;
    if (async_mode_flag && this.is_pending) {
      this.is_pending = false;
      pending_boundaries.delete(this);
    }
    if (this.#main_effect) {
      destroy_effect(this.#main_effect);
      this.#main_effect = null;
    }
    if (this.#pending_effect) {
      destroy_effect(this.#pending_effect);
      this.#pending_effect = null;
    }
    if (this.#failed_effect) {
      destroy_effect(this.#failed_effect);
      this.#failed_effect = null;
    }
    if (hydrating) {
      set_hydrate_node(this.#hydrate_open);
      next();
      set_hydrate_node(skip_nodes());
    }
    let failed = this.#props.failed;
    const handle_error_result = (transformed_error) => {
      if (this.#is_destroyed())
        return;
      const { reset, invoke_onerror } = this.#create_reset(transformed_error);
      invoke_onerror();
      if (failed && !this.#is_destroyed()) {
        this.#failed_effect = this.#run(() => {
          try {
            return branch(() => {
              var effect = active_effect;
              effect.b = this;
              effect.f |= BOUNDARY_EFFECT;
              failed(this.#anchor, () => transformed_error, () => reset);
            });
          } catch (error) {
            invoke_error_boundary(error, this.#effect.parent);
            return null;
          }
        });
      }
    };
    queue_micro_task(() => {
      if (this.#is_destroyed())
        return;
      var result;
      try {
        result = this.transform_error(error);
      } catch (e) {
        invoke_error_boundary(e, this.#effect && this.#effect.parent);
        return;
      }
      if (result !== null && typeof result === "object" && typeof result.then === "function") {
        result.then(handle_error_result, (e) => invoke_error_boundary(e, this.#effect && this.#effect.parent));
      } else {
        handle_error_result(result);
      }
    });
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/render.js
var should_intro = true;
function set_text(text, value) {
  var str = value == null ? "" : typeof value === "object" ? `${value}` : value;
  if (str !== (text[TEXT_CACHE] ??= get_node_value(text))) {
    text[TEXT_CACHE] = str;
    set_node_value(text, `${str}`);
  }
}
function mount(component, options) {
  return _mount(component, options);
}
function hydrate(component, options) {
  options.intro = options.intro ?? false;
  const target = options.target;
  const was_hydrating = hydrating;
  const previous_hydrate_node = hydrate_node;
  try {
    var anchor = get_first_child(target);
    while (anchor && (node_type(anchor) !== COMMENT_NODE || get_node_value(anchor) !== HYDRATION_START)) {
      anchor = get_next_sibling(anchor);
    }
    if (!anchor) {
      throw HYDRATION_ERROR;
    }
    set_hydrating(true);
    set_hydrate_node(anchor);
    const instance = _mount(component, { ...options, anchor });
    if (async_mode_flag && current_batch !== null) {
      current_batch.commit_writes();
    }
    set_hydrating(false);
    return instance;
  } catch (error) {
    if (error instanceof Error && error.message.split(`
`).some((line) => line.startsWith("https://svelte.dev/e/"))) {
      throw error;
    }
    if (error !== HYDRATION_ERROR) {
      console.warn("Failed to hydrate: ", error);
    }
    if (options.recover === false) {
      hydration_failed();
    }
    clear_text_content(target);
    set_hydrating(false);
    return mount(component, options);
  } finally {
    set_hydrating(was_hydrating);
    set_hydrate_node(previous_hydrate_node);
  }
}
function _mount(Component, options) {
  var previous_renderer = custom_renderers_flag && options.renderer ? push_renderer(options.renderer) : undefined;
  var was_hydrating_data = hydrating_data;
  set_hydrating_data(false);
  try {
    return _mount_inner(Component, options);
  } finally {
    set_hydrating_data(was_hydrating_data);
    if (custom_renderers_flag && previous_renderer !== undefined)
      pop_renderer(previous_renderer);
  }
}
function _mount_inner(Component, { target, anchor, props = {}, events, context, intro = true, transformError, renderer }) {
  var component = undefined;
  var unmount = component_root(() => {
    var anchor_node = anchor ?? append_child(target, create_anchor());
    new Boundary(anchor_node, {
      pending: () => {}
    }, (anchor_node) => {
      push({});
      var ctx = component_context;
      if (context)
        ctx.c = context;
      if (events) {
        props.$$events = events;
      }
      if (hydrating) {
        assign_nodes(anchor_node, null);
      }
      should_intro = intro;
      component = Component(anchor_node, props) || mark_as_component();
      should_intro = true;
      if (hydrating) {
        active_effect.nodes.end = hydrate_node;
        if (hydrate_node === null || node_type(hydrate_node) !== COMMENT_NODE || get_node_value(hydrate_node) !== HYDRATION_END) {
          hydration_mismatch();
          throw HYDRATION_ERROR;
        }
      }
      pop();
    }, transformError);
    var stop_listening = renderer ? null : listen_to_delegated_events(target);
    return () => {
      stop_listening?.();
      if (anchor_node !== anchor) {
        var parent = get_parent_node(anchor_node);
        if (parent)
          remove_child(parent, anchor_node);
      }
    };
  });
  mounted_components.set(component, unmount);
  return component;
}
var mounted_components = new WeakMap;
function unmount(component, options) {
  const fn = mounted_components.get(component);
  if (fn) {
    mounted_components.delete(component);
    return fn(options);
  }
  if (dev_fallback_default) {
    lifecycle_double_unmount();
  }
  return Promise.resolve();
}
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/blocks/key.js
var NAN = Symbol("NaN");
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/shared/attributes.js
var replacements = {
  translate: new Map([
    [true, "yes"],
    [false, "no"]
  ])
};
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/blocks/each.js
function index(_, i) {
  return i;
}
function pause_effects(state, to_destroy, controlled_anchor) {
  var done = [];
  var length = to_destroy.length;
  var group;
  for (var i = 0;i < length; i++) {
    let effect = to_destroy[i];
    pause_effect(effect, () => {
      if (group) {
        group.pending.delete(effect);
        group.done.add(effect);
        if (group.pending.size === 0) {
          var groups = state.outrogroups;
          destroy_effects(state, array_from(group.done));
          groups.delete(group);
          if (groups.size === 0) {
            state.outrogroups = null;
          }
        }
      } else {
        done.push(effect);
      }
    }, false);
  }
  if (done.length === length) {
    var fast_path = controlled_anchor !== null && state.pending.size === 0;
    if (fast_path) {
      var anchor = controlled_anchor;
      var parent_node = get_parent_node(anchor);
      clear_text_content(parent_node);
      append_child(parent_node, anchor);
      state.items.clear();
    }
    destroy_effects(state, to_destroy, !fast_path);
  } else {
    group = {
      pending: new Set(to_destroy),
      done: new Set(done)
    };
    for (const effect of done) {
      group.pending.delete(effect);
    }
    (state.outrogroups ??= new Set).add(group);
  }
}
function selected_effects(state) {
  var selected = new Set;
  for (const keys of state.pending.values()) {
    for (const key of keys) {
      selected.add(state.items.get(key).e);
    }
  }
  return selected;
}
function destroy_effects(state, to_destroy, remove_dom = true) {
  var preserved_effects = state.pending.size > 0 ? selected_effects(state) : undefined;
  for (var i = 0;i < to_destroy.length; i++) {
    var e = to_destroy[i];
    if (preserved_effects?.has(e)) {
      e.f |= EFFECT_OFFSCREEN;
      const fragment = create_fragment();
      move_effect(e, fragment);
      resume_effect(e);
      if (e !== state.effect.last) {
        link(state, e.prev, e.next);
        link(state, state.effect.last, e);
        link(state, e, null);
      }
    } else {
      destroy_effect(to_destroy[i], remove_dom);
    }
  }
}
function is_outroing(state, effect) {
  if (state.outrogroups !== null) {
    for (const group of state.outrogroups) {
      if (group.pending.has(effect) || group.done.has(effect))
        return true;
    }
  }
  return false;
}
var offscreen_anchors = new WeakMap;
var dom_weak_key = {};
function get_offscreen_anchor() {
  var cached = offscreen_anchors.get(current_renderer ?? dom_weak_key);
  if (cached)
    return cached;
  var offscreen_anchor = create_anchor();
  if (current_renderer) {
    var fragment = create_fragment();
    append_child(fragment, offscreen_anchor);
  }
  offscreen_anchors.set(current_renderer ?? dom_weak_key, offscreen_anchor);
  return offscreen_anchor;
}
function each(node, flags, get_collection, get_key, render_fn, fallback_fn = null) {
  var anchor = node;
  var items = new Map;
  var is_controlled = (flags & EACH_IS_CONTROLLED) !== 0;
  var renderer = current_renderer;
  if (is_controlled) {
    var parent_node = node;
    anchor = hydrating ? set_hydrate_node(get_first_child(parent_node)) : append_child(parent_node, create_anchor());
  }
  if (hydrating) {
    hydrate_next();
  }
  var fallback = null;
  var each_array = derived_safe_equal(() => {
    var collection = get_collection();
    return is_array(collection) ? collection : collection == null ? [] : array_from(collection);
  });
  if (dev_fallback_default) {
    tag(each_array, "{#each ...}");
  }
  var pending = new Map;
  var runs = 0;
  function commit(batch) {
    if ((state.effect.f & DESTROYED) !== 0) {
      return;
    }
    var previous_renderer = custom_renderers_flag ? push_renderer(renderer) : null;
    try {
      state.pending.delete(batch);
      if (runs === 1)
        return;
      var array = get(each_array);
      state.fallback = fallback;
      reconcile(state, array, anchor, flags, get_key);
      if (fallback !== null) {
        if (array.length === 0) {
          if ((fallback.f & EFFECT_OFFSCREEN) === 0) {
            resume_effect(fallback);
          } else {
            fallback.f ^= EFFECT_OFFSCREEN;
            move(fallback, null, anchor);
          }
        } else {
          pause_effect(fallback, () => {
            fallback = null;
          });
        }
      }
    } finally {
      if (custom_renderers_flag)
        pop_renderer(previous_renderer);
    }
    destroy_unselected();
  }
  function discard(batch) {
    state.pending.delete(batch);
    if ((state.effect.f & DESTROYED) === 0) {
      destroy_unselected();
    }
  }
  function destroy_unselected() {
    var selected;
    var effect = state.effect.last;
    while (effect !== null) {
      var prev = effect.prev;
      if ((effect.f & BRANCH_EFFECT) !== 0 && effect !== fallback) {
        if ((effect.f & EFFECT_OFFSCREEN) === 0)
          break;
        selected ??= selected_effects(state);
        if (!selected.has(effect) && !is_outroing(state, effect)) {
          destroy_effect(effect);
        }
      }
      effect = prev;
    }
  }
  var effect = block(() => {
    var first_run = ++runs === 1;
    var array = get(each_array);
    var length = array.length;
    let mismatch = false;
    if (hydrating) {
      var is_else = read_hydration_instruction(anchor) === HYDRATION_START_ELSE;
      if (is_else !== (length === 0)) {
        anchor = skip_nodes();
        set_hydrate_node(anchor);
        set_hydrating(false);
        mismatch = true;
      }
    }
    var keys = new Set;
    var batch = current_batch;
    var defer = should_defer_append() || async_mode_flag && batch?.started;
    for (var index = 0;index < length; index += 1) {
      if (hydrating && node_type(hydrate_node) === COMMENT_NODE && get_node_value(hydrate_node) === HYDRATION_END) {
        anchor = hydrate_node;
        mismatch = true;
        set_hydrating(false);
      }
      var value = array[index];
      var key = get_key(value, index);
      if (dev_fallback_default) {
        var key_again = get_key(value, index);
        if (key !== key_again) {
          each_key_volatile({ index: String(index), a: String(key), b: String(key_again) });
        }
      }
      var item = first_run ? null : items.get(key);
      if (item) {
        if (item.v)
          internal_set(item.v, value);
        if (item.i)
          internal_set(item.i, index);
        if (defer) {
          batch.unskip_effect(item.e);
        }
      } else {
        item = create_item(items, first_run ? anchor : get_offscreen_anchor(), value, key, index, render_fn, flags, get_collection);
        if (!first_run) {
          item.e.f |= EFFECT_OFFSCREEN;
        }
        if (defer)
          batch.unskip_new_effect(item.e);
        items.set(key, item);
      }
      keys.add(key);
    }
    if (length === 0 && fallback_fn && !fallback) {
      if (first_run) {
        fallback = branch(() => fallback_fn(anchor));
      } else {
        fallback = branch(() => fallback_fn(get_offscreen_anchor()));
        fallback.f |= EFFECT_OFFSCREEN;
        if (defer)
          batch.unskip_new_effect(fallback);
      }
    }
    if (defer && fallback !== null) {
      if (length === 0) {
        batch.unskip_effect(fallback);
      } else {
        batch.skip_effect(fallback);
      }
    }
    if (length > keys.size) {
      if (dev_fallback_default) {
        validate_each_keys(array, get_key);
      } else {
        each_key_duplicate({ a: "", b: "", value: "" });
      }
    }
    if (hydrating && length > 0) {
      set_hydrate_node(skip_nodes());
    }
    if (!first_run || defer) {
      pending.set(batch, keys);
      if (defer) {
        if (items.size !== keys.size) {
          for (const [key, item] of items) {
            if (!keys.has(key)) {
              batch.skip_effect(item.e);
            }
          }
        }
        batch.oncommit(commit);
        batch.ondiscard(discard);
      } else {
        commit(batch);
        if (!async_mode_flag && batch !== null && batch.has_skipped_branches) {
          for (const key of keys) {
            var selected = items.get(key);
            if (selected !== undefined) {
              batch.unskip_effect(selected.e);
            }
          }
          if (length === 0 && fallback !== null) {
            batch.unskip_effect(fallback);
          }
        }
      }
    }
    if (mismatch) {
      set_hydrating(true);
    }
    get(each_array);
  });
  var state = { effect, flags, items, pending, outrogroups: null, fallback };
  if (hydrating) {
    anchor = hydrate_node;
  }
}
function skip_to_branch(effect) {
  while (effect !== null && (effect.f & BRANCH_EFFECT) === 0) {
    effect = effect.next;
  }
  return effect;
}
function reconcile(state, array, anchor, flags, get_key) {
  var is_animated = (flags & EACH_IS_ANIMATED) !== 0;
  var length = array.length;
  var items = state.items;
  var current = skip_to_branch(state.effect.first);
  var seen;
  var prev = null;
  var to_animate;
  var matched = [];
  var stashed = [];
  var value;
  var key;
  var effect;
  var i;
  if (is_animated) {
    for (i = 0;i < length; i += 1) {
      value = array[i];
      key = get_key(value, i);
      effect = items.get(key).e;
      if ((effect.f & EFFECT_OFFSCREEN) === 0) {
        effect.nodes?.a?.measure();
        (to_animate ??= new Set).add(effect);
      }
    }
  }
  for (i = 0;i < length; i += 1) {
    value = array[i];
    key = get_key(value, i);
    effect = items.get(key).e;
    if (state.outrogroups !== null) {
      for (const group of state.outrogroups) {
        group.pending.delete(effect);
        group.done.delete(effect);
      }
    }
    if ((effect.f & INERT) !== 0) {
      resume_effect(effect);
      if (is_animated) {
        effect.nodes?.a?.unfix();
        (to_animate ??= new Set).delete(effect);
      }
    }
    if ((effect.f & EFFECT_OFFSCREEN) !== 0) {
      effect.f ^= EFFECT_OFFSCREEN;
      if (is_animated)
        effect.nodes?.a?.unfix();
      if (effect === current) {
        move(effect, null, anchor);
        resume_effect(effect);
      } else {
        var next = prev ? prev.next : current;
        if (effect === state.effect.last) {
          state.effect.last = effect.prev;
        }
        if (effect.prev)
          effect.prev.next = effect.next;
        if (effect.next)
          effect.next.prev = effect.prev;
        link(state, prev, effect);
        link(state, effect, next);
        move(effect, next, anchor);
        resume_effect(effect);
        prev = effect;
        matched = [];
        stashed = [];
        current = skip_to_branch(prev.next);
        continue;
      }
    }
    if (effect !== current) {
      if (seen !== undefined && seen.has(effect)) {
        if (matched.length < stashed.length) {
          var start = stashed[0];
          var j;
          prev = start.prev;
          var a = matched[0];
          var b = matched[matched.length - 1];
          for (j = 0;j < matched.length; j += 1) {
            move(matched[j], start, anchor);
          }
          for (j = 0;j < stashed.length; j += 1) {
            seen.delete(stashed[j]);
          }
          link(state, a.prev, b.next);
          link(state, prev, a);
          link(state, b, start);
          current = start;
          prev = b;
          i -= 1;
          matched = [];
          stashed = [];
        } else {
          seen.delete(effect);
          move(effect, current, anchor);
          link(state, effect.prev, effect.next);
          link(state, effect, prev === null ? state.effect.first : prev.next);
          link(state, prev, effect);
          prev = effect;
        }
        continue;
      }
      matched = [];
      stashed = [];
      while (current !== null && current !== effect) {
        (seen ??= new Set).add(current);
        stashed.push(current);
        current = skip_to_branch(current.next);
      }
      if (current === null) {
        continue;
      }
    }
    if ((effect.f & EFFECT_OFFSCREEN) === 0) {
      matched.push(effect);
    }
    prev = effect;
    current = skip_to_branch(effect.next);
  }
  if (state.outrogroups !== null) {
    for (const group of state.outrogroups) {
      if (group.pending.size === 0) {
        destroy_effects(state, array_from(group.done));
        state.outrogroups?.delete(group);
      }
    }
    if (state.outrogroups.size === 0) {
      state.outrogroups = null;
    }
  }
  if (current !== null || seen !== undefined) {
    var to_destroy = [];
    if (seen !== undefined) {
      for (effect of seen) {
        if ((effect.f & INERT) === 0) {
          to_destroy.push(effect);
        }
      }
    }
    while (current !== null) {
      if ((current.f & (INERT | EFFECT_OFFSCREEN)) === 0 && current !== state.fallback) {
        to_destroy.push(current);
      }
      current = skip_to_branch(current.next);
    }
    var destroy_length = to_destroy.length;
    if (destroy_length > 0) {
      var controlled_anchor = (flags & EACH_IS_CONTROLLED) !== 0 && length === 0 ? anchor : null;
      if (is_animated) {
        for (i = 0;i < destroy_length; i += 1) {
          var am = to_destroy[i].nodes?.a;
          am?.measure();
          am?.capture_size();
        }
        for (i = 0;i < destroy_length; i += 1)
          to_destroy[i].nodes?.a?.set_position();
        for (i = 0;i < destroy_length; i += 1)
          to_destroy[i].nodes?.a?.set_transform();
      }
      pause_effects(state, to_destroy, controlled_anchor);
    }
  }
  if (is_animated) {
    queue_micro_task(() => {
      if (to_animate === undefined)
        return;
      for (effect of to_animate) {
        effect.nodes?.a?.apply();
      }
    });
  }
}
function create_item(items, anchor, value, key, index, render_fn, flags, get_collection) {
  var v = (flags & EACH_ITEM_REACTIVE) !== 0 ? (flags & EACH_ITEM_IMMUTABLE) === 0 ? mutable_source(value, false, false) : source(value) : null;
  var i = (flags & EACH_INDEX_REACTIVE) !== 0 ? source(index) : null;
  if (dev_fallback_default && v) {
    v.trace = () => {
      get_collection()[i?.v ?? index];
    };
  }
  return {
    v,
    i,
    e: branch(() => {
      render_fn(anchor, v ?? value, i ?? index, get_collection);
      return () => {
        items.delete(key);
      };
    })
  };
}
function move(effect, next, anchor) {
  if (!effect.nodes)
    return;
  var node = effect.nodes.start;
  var end = effect.nodes.end;
  var dest = next && (next.f & EFFECT_OFFSCREEN) === 0 ? next.nodes.start : anchor;
  while (node !== null) {
    var next_node = get_next_sibling(node);
    insert_before(dest, node);
    if (node === end) {
      return;
    }
    node = next_node;
  }
}
function link(state, prev, next) {
  if (prev === null) {
    state.effect.first = next;
  } else {
    prev.next = next;
  }
  if (next === null) {
    state.effect.last = prev;
  } else {
    next.prev = prev;
  }
}
function validate_each_keys(array, key_fn) {
  const keys = new Map;
  const length = array.length;
  for (let i = 0;i < length; i++) {
    const key = key_fn(array[i], i);
    if (keys.has(key)) {
      const a = String(keys.get(key));
      const b = String(i);
      let k = String(key);
      if (k.startsWith("[object "))
        k = null;
      each_key_duplicate(k === null ? { a, b } : { a, b, value: k });
    }
    keys.set(key, i);
  }
}
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/custom-renderer/containers.js
var containers = new Map;
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/timing.js
var now = true_default ? () => performance.now() : () => Date.now();
var raf = {
  tick: (_) => {
    if (custom_renderers_flag) {
      return typeof requestAnimationFrame === "function" ? requestAnimationFrame(_) : setTimeout(_, 1000 / 60);
    }
    return (true_default ? requestAnimationFrame : noop)(_);
  },
  now: () => now(),
  tasks: new Set
};
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/blocks/svelte-head.js
function head(hash, render_fn) {
  let previous_hydrate_node = null;
  let was_hydrating = hydrating;
  var anchor;
  if (hydrating) {
    previous_hydrate_node = hydrate_node;
    var head_anchor = get_first_child(document.head);
    while (head_anchor !== null && (node_type(head_anchor) !== COMMENT_NODE || get_node_value(head_anchor) !== hash)) {
      head_anchor = get_next_sibling(head_anchor);
    }
    if (head_anchor === null) {
      set_hydrating(false);
    } else {
      var start = get_next_sibling(head_anchor);
      remove_node(head_anchor);
      set_hydrate_node(start);
    }
  }
  if (!hydrating) {
    anchor = append_child(document.head, create_anchor());
  }
  try {
    block(() => {
      var e = branch(() => {
        teardown(() => {
          var nodes = e?.nodes;
          if (nodes?.end && get_parent_node(nodes.start)) {
            remove_effect_dom(nodes.start, nodes.end);
          }
        });
        render_fn(anchor);
      });
      if (!hydrating) {
        if (e.nodes === null) {
          e.nodes = { start: anchor, end: anchor, a: null, t: null };
        } else {
          e.nodes.end = anchor;
        }
      }
    });
  } finally {
    if (was_hydrating) {
      set_hydrating(true);
      set_hydrate_node(previous_hydrate_node);
    }
  }
}
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var CLASS = Symbol("class");
var STYLE = Symbol("style");
var IS_CUSTOM_ELEMENT = Symbol("is custom element");
var IS_HTML = Symbol("is html");
var setters_cache = new Map;
var empty_setters = new Set;
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
var pending = new Set;
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/elements/bindings/size.js
class ResizeObserverSingleton {
  #listeners = new WeakMap;
  #observer;
  #options;
  static entries = new WeakMap;
  constructor(options) {
    this.#options = options;
  }
  observe(element, listener) {
    var listeners = this.#listeners.get(element) || new Set;
    listeners.add(listener);
    this.#listeners.set(element, listeners);
    this.#getObserver().observe(element, this.#options);
    return () => {
      var listeners = this.#listeners.get(element);
      listeners.delete(listener);
      if (listeners.size === 0) {
        this.#listeners.delete(element);
        this.#observer.unobserve(element);
      }
    };
  }
  #getObserver() {
    return this.#observer ?? (this.#observer = new ResizeObserver((entries) => {
      for (var entry of entries) {
        ResizeObserverSingleton.entries.set(entry.target, entry);
        for (var listener of this.#listeners.get(entry.target) || []) {
          listener(entry);
        }
      }
    }));
  }
}
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/reactivity/store.js
var IS_UNMOUNTED = Symbol("unmounted");
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/legacy/legacy-client.js
function createClassComponent(options) {
  return new Svelte4Component(options);
}
class Svelte4Component {
  #events;
  #instance;
  constructor(options) {
    var sources = new Map;
    var add_source = (key, value) => {
      var s = mutable_source(value, false, false);
      sources.set(key, s);
      return s;
    };
    const props = new Proxy({ ...options.props || {}, $$events: {} }, {
      get(target, prop) {
        return get(sources.get(prop) ?? add_source(prop, Reflect.get(target, prop)));
      },
      has(target, prop) {
        if (prop === LEGACY_PROPS)
          return true;
        get(sources.get(prop) ?? add_source(prop, Reflect.get(target, prop)));
        return Reflect.has(target, prop);
      },
      set(target, prop, value) {
        set(sources.get(prop) ?? add_source(prop, value), value);
        return Reflect.set(target, prop, value);
      }
    });
    const render_options = {
      target: options.target,
      anchor: options.anchor,
      props,
      context: options.context,
      intro: options.intro ?? false,
      recover: options.recover,
      transformError: options.transformError
    };
    this.#instance = options.hydrate ? hydrate(options.component, render_options) : mount(options.component, render_options);
    if (!async_mode_flag && (!options?.props?.$$host || options.sync === false)) {
      flushSync();
    }
    this.#events = props.$$events;
    for (const key of Object.keys(this.#instance)) {
      if (key === "$set" || key === "$destroy" || key === "$on")
        continue;
      define_property(this, key, {
        get() {
          return this.#instance[key];
        },
        set(value) {
          this.#instance[key] = value;
        },
        enumerable: true
      });
    }
    this.#instance.$set = (next) => {
      Object.assign(props, next);
    };
    this.#instance.$destroy = () => {
      unmount(this.#instance);
    };
  }
  $set(props) {
    this.#instance.$set(props);
  }
  $on(event, callback) {
    this.#events[event] = this.#events[event] || [];
    const cb = (...args) => callback.call(this, ...args);
    this.#events[event].push(cb);
    return () => {
      this.#events[event] = this.#events[event].filter((fn) => fn !== cb);
    };
  }
  $destroy() {
    this.#instance.$destroy();
  }
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/client/dom/elements/custom-element.js
var SvelteElement;
if (typeof HTMLElement === "function") {
  SvelteElement = class extends HTMLElement {
    $$ctor;
    $$s;
    $$c;
    $$cn = false;
    $$d = {};
    $$r = false;
    $$p_d = {};
    $$l = {};
    $$l_u = new Map;
    $$me;
    $$shadowRoot = null;
    constructor($$componentCtor, $$slots, shadow_root_init) {
      super();
      this.$$ctor = $$componentCtor;
      this.$$s = $$slots;
      if (shadow_root_init) {
        this.$$shadowRoot = this.attachShadow(shadow_root_init);
      }
    }
    addEventListener(type, listener, options) {
      this.$$l[type] = this.$$l[type] || [];
      this.$$l[type].push(listener);
      if (this.$$c) {
        const unsub = this.$$c.$on(type, listener);
        this.$$l_u.set(listener, unsub);
      }
      super.addEventListener(type, listener, options);
    }
    removeEventListener(type, listener, options) {
      super.removeEventListener(type, listener, options);
      if (this.$$c) {
        const unsub = this.$$l_u.get(listener);
        if (unsub) {
          unsub();
          this.$$l_u.delete(listener);
        }
      }
    }
    async connectedCallback() {
      this.$$cn = true;
      if (!this.$$c) {
        let create_slot = function(name) {
          return (anchor) => {
            const slot = create_element("slot");
            if (name !== "default")
              slot.name = name;
            append(anchor, slot);
          };
        };
        await Promise.resolve();
        if (!this.$$cn || this.$$c) {
          return;
        }
        const $$slots = {};
        const existing_slots = get_custom_elements_slots(this);
        for (const name of this.$$s) {
          if (name in existing_slots) {
            if (name === "default" && !this.$$d.children) {
              this.$$d.children = create_slot(name);
              $$slots.default = true;
            } else {
              $$slots[name] = create_slot(name);
            }
          }
        }
        for (const attribute of this.attributes) {
          const name = this.$$g_p(attribute.name);
          if (!(name in this.$$d)) {
            this.$$d[name] = get_custom_element_value(name, attribute.value, this.$$p_d, "toProp");
          }
        }
        for (const key in this.$$p_d) {
          if (!(key in this.$$d) && this[key] !== undefined) {
            this.$$d[key] = this[key];
            delete this[key];
          }
        }
        this.$$c = createClassComponent({
          component: this.$$ctor,
          target: this.$$shadowRoot || this,
          props: {
            ...this.$$d,
            $$slots,
            $$host: this
          }
        });
        this.$$me = effect_root(() => {
          render_effect(() => {
            this.$$r = true;
            for (const key of object_keys(this.$$c)) {
              if (!this.$$p_d[key]?.reflect)
                continue;
              this.$$d[key] = this.$$c[key];
              const attribute_value = get_custom_element_value(key, this.$$d[key], this.$$p_d, "toAttribute");
              if (attribute_value == null) {
                this.removeAttribute(this.$$p_d[key].attribute || key);
              } else {
                this.setAttribute(this.$$p_d[key].attribute || key, attribute_value);
              }
            }
            this.$$r = false;
          });
        });
        for (const type in this.$$l) {
          for (const listener of this.$$l[type]) {
            const unsub = this.$$c.$on(type, listener);
            this.$$l_u.set(listener, unsub);
          }
        }
        this.$$l = {};
      }
    }
    attributeChangedCallback(attr, _oldValue, newValue) {
      if (this.$$r)
        return;
      attr = this.$$g_p(attr);
      this.$$d[attr] = get_custom_element_value(attr, newValue, this.$$p_d, "toProp");
      this.$$c?.$set({ [attr]: this.$$d[attr] });
    }
    disconnectedCallback() {
      this.$$cn = false;
      Promise.resolve().then(() => {
        if (!this.$$cn && this.$$c) {
          this.$$c.$destroy();
          this.$$me();
          this.$$c = undefined;
        }
      });
    }
    $$g_p(attribute_name) {
      return object_keys(this.$$p_d).find((key) => this.$$p_d[key].attribute === attribute_name || !this.$$p_d[key].attribute && key.toLowerCase() === attribute_name) || attribute_name;
    }
  };
}
function get_custom_element_value(prop, value, props_definition, transform) {
  const type = props_definition[prop]?.type;
  value = type === "Boolean" && typeof value !== "boolean" ? value != null : value;
  if (!transform || !props_definition[prop]) {
    return value;
  } else if (transform === "toAttribute") {
    switch (type) {
      case "Object":
      case "Array":
        return value == null ? null : JSON.stringify(value);
      case "Boolean":
        return value ? "" : null;
      case "Number":
        return value == null ? null : value;
      default:
        return value;
    }
  } else {
    switch (type) {
      case "Object":
      case "Array":
        return value && JSON.parse(value);
      case "Boolean":
        return value;
      case "Number":
        return value != null ? +value : value;
      default:
        return value;
    }
  }
}
function get_custom_elements_slots(element) {
  const result = {};
  element.childNodes.forEach((node) => {
    result[node.slot || "default"] = true;
  });
  return result;
}
// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/index-client.js
if (dev_fallback_default) {
  let throw_rune_error = function(rune) {
    if (!(rune in globalThis)) {
      let value;
      Object.defineProperty(globalThis, rune, {
        configurable: true,
        get: () => {
          if (value !== undefined) {
            return value;
          }
          rune_outside_svelte({ rune });
        },
        set: (v) => {
          value = v;
        }
      });
    }
  };
  throw_rune_error("$state");
  throw_rune_error("$effect");
  throw_rune_error("$derived");
  throw_rune_error("$inspect");
  throw_rune_error("$props");
  throw_rune_error("$bindable");
}

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/init-operations.js
init_operations();

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/version.js
var PUBLIC_VERSION = "5";

// ../node_modules/.bun/svelte@5.63.0/node_modules/svelte/src/internal/disclose-version.js
if (typeof window !== "undefined") {
  ((globalThis.__svelte ??= {}).v ??= new Set).add(PUBLIC_VERSION);
}

// resources/views/pages/welcome.svelte
var root = from_html(`<li> </li>`);
var root_1 = from_html(`<h1> </h1> <p> </p> <button> </button> <ul></ul>`, 1);
function Welcome($$anchor, $$props) {
  let count = state(0);
  var fragment = root_1();
  head("gcstw", ($$anchor) => {
    deferred_template_effect(() => {
      $document.title = $$props.appName ?? "";
    });
  });
  var h1 = first_child(fragment);
  var text = only_child(h1, true);
  var p = sibling(h1, 2);
  var text_1 = only_child(p, true);
  var button = sibling(p, 2);
  var text_2 = only_child(button);
  var ul = sibling(button, 2);
  each(ul, 21, () => $$props.items, index, ($$anchor, item) => {
    var li = root();
    var text_3 = only_child(li, true);
    template_effect(() => set_text(text_3, get(item)));
    append($$anchor, li);
  });
  reset(ul);
  template_effect(() => {
    set_text(text, $$props.appName);
    set_text(text_1, $$props.note);
    set_text(text_2, `Diklik ${get(count) ?? ""} kali`);
  });
  delegated("click", button, () => update(count));
  append($$anchor, fragment);
}
delegate(["click"]);

// .nusa/client/pages.welcome.ts
var target = document.getElementById("app");
var props = JSON.parse(document.getElementById("__larabun_props__")?.textContent ?? "{}");
hydrate(Welcome, { target, props });

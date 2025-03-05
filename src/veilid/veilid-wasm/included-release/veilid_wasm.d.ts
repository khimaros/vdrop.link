/* tslint:disable */
/* eslint-disable */
export function initialize_veilid_wasm(): void;
export function initialize_veilid_core(platform_config: string): void;
export function change_log_level(layer: string, log_level: string): void;
export function change_log_ignore(layer: string, log_ignore: string): void;
export function startup_veilid_core(update_callback_js: Function, json_config: string): Promise<any>;
export function get_veilid_state(): Promise<any>;
export function attach(): Promise<any>;
export function detach(): Promise<any>;
export function shutdown_veilid_core(): Promise<any>;
export function routing_context(): Promise<any>;
export function release_routing_context(id: number): number;
export function routing_context_with_default_safety(id: number): number;
export function routing_context_with_safety(id: number, safety_selection: string): number;
export function routing_context_with_sequencing(id: number, sequencing: string): number;
export function routing_context_safety(id: number): Promise<any>;
export function routing_context_app_call(id: number, target_string: string, request: string): Promise<any>;
export function routing_context_app_message(id: number, target_string: string, message: string): Promise<any>;
export function routing_context_create_dht_record(id: number, schema: string, owner: string | null | undefined, kind: number): Promise<any>;
export function routing_context_open_dht_record(id: number, key: string, writer?: string | null): Promise<any>;
export function routing_context_close_dht_record(id: number, key: string): Promise<any>;
export function routing_context_delete_dht_record(id: number, key: string): Promise<any>;
export function routing_context_get_dht_value(id: number, key: string, subkey: number, force_refresh: boolean): Promise<any>;
export function routing_context_set_dht_value(id: number, key: string, subkey: number, data: string, writer?: string | null): Promise<any>;
export function routing_context_watch_dht_values(id: number, key: string, subkeys: string, expiration: string, count: number): Promise<any>;
export function routing_context_cancel_dht_watch(id: number, key: string, subkeys: string): Promise<any>;
export function routing_context_inspect_dht_record(id: number, key: string, subkeys: string, scope: string): Promise<any>;
export function new_private_route(): Promise<any>;
export function new_custom_private_route(stability: string, sequencing: string): Promise<any>;
export function import_remote_private_route(blob: string): Promise<any>;
export function release_private_route(route_id: string): Promise<any>;
export function app_call_reply(call_id: string, message: string): Promise<any>;
export function open_table_db(name: string, column_count: number): Promise<any>;
export function release_table_db(id: number): number;
export function delete_table_db(name: string): Promise<any>;
export function table_db_get_column_count(id: number): number;
export function table_db_get_keys(id: number, col: number): Promise<any>;
export function table_db_transact(id: number): number;
export function release_table_db_transaction(id: number): number;
export function table_db_transaction_commit(id: number): Promise<any>;
export function table_db_transaction_rollback(id: number): Promise<any>;
export function table_db_transaction_store(id: number, col: number, key: string, value: string): Promise<any>;
export function table_db_transaction_delete(id: number, col: number, key: string): Promise<any>;
export function table_db_store(id: number, col: number, key: string, value: string): Promise<any>;
export function table_db_load(id: number, col: number, key: string): Promise<any>;
export function table_db_delete(id: number, col: number, key: string): Promise<any>;
export function valid_crypto_kinds(): string;
export function best_crypto_kind(): number;
export function verify_signatures(node_ids: string, data: string, signatures: string): Promise<any>;
export function generate_signatures(data: string, key_pairs: string): Promise<any>;
export function generate_key_pair(kind: number): Promise<any>;
export function crypto_cached_dh(kind: number, key: string, secret: string): Promise<any>;
export function crypto_compute_dh(kind: number, key: string, secret: string): Promise<any>;
export function crypto_generate_shared_secret(kind: number, key: string, secret: string, domain: string): Promise<any>;
export function crypto_random_bytes(kind: number, len: number): Promise<any>;
export function crypto_default_salt_length(kind: number): Promise<any>;
export function crypto_hash_password(kind: number, password: string, salt: string): Promise<any>;
export function crypto_verify_password(kind: number, password: string, password_hash: string): Promise<any>;
export function crypto_derive_shared_secret(kind: number, password: string, salt: string): Promise<any>;
export function crypto_random_nonce(kind: number): Promise<any>;
export function crypto_random_shared_secret(kind: number): Promise<any>;
export function crypto_generate_key_pair(kind: number): Promise<any>;
export function crypto_generate_hash(kind: number, data: string): Promise<any>;
export function crypto_validate_key_pair(kind: number, key: string, secret: string): Promise<any>;
export function crypto_validate_hash(kind: number, data: string, hash: string): Promise<any>;
export function crypto_distance(kind: number, key1: string, key2: string): Promise<any>;
export function crypto_sign(kind: number, key: string, secret: string, data: string): Promise<any>;
export function crypto_verify(kind: number, key: string, data: string, signature: string): Promise<any>;
export function crypto_aead_overhead(kind: number): Promise<any>;
export function crypto_decrypt_aead(kind: number, body: string, nonce: string, shared_secret: string, associated_data?: string | null): Promise<any>;
export function crypto_encrypt_aead(kind: number, body: string, nonce: string, shared_secret: string, associated_data?: string | null): Promise<any>;
export function crypto_crypt_no_auth(kind: number, body: string, nonce: string, shared_secret: string): Promise<any>;
export function now(): string;
export function debug(command: string): Promise<any>;
export function veilid_version_string(): string;
export function veilid_version(): any;
export function default_veilid_config(): string;
export interface VeilidWASMConfigLoggingPerformance {
    enabled: boolean;
    level: VeilidConfigLogLevel;
    logs_in_timings: boolean;
    logs_in_console: boolean;
    ignore_log_targets: string[];
}

export interface VeilidWASMConfigLoggingAPI {
    enabled: boolean;
    level: VeilidConfigLogLevel;
    ignore_log_targets: string[];
}

export interface VeilidWASMConfigLogging {
    performance: VeilidWASMConfigLoggingPerformance;
    api: VeilidWASMConfigLoggingAPI;
}

export interface VeilidWASMConfig {
    logging: VeilidWASMConfigLogging;
}

export interface VeilidRouteBlob {
    route_id: RouteId;
    blob: string;
}

export interface VeilidVersion {
    major: number;
    minor: number;
    patch: number;
}


export type UpdateVeilidFunction = (event: VeilidUpdate) => void;

// Type overrides for structs that always get serialized by serde.
export type CryptoKey = string;
export type Nonce = string;
export type Signature = string;
export type KeyPair = `${PublicKey}:${SecretKey}`;
export type FourCC = "NONE" | "VLD0" | string;
export type CryptoTyped<TCryptoKey extends string> = `${FourCC}:${TCryptoKey}`;
export type CryptoTypedGroup<TCryptoKey extends string> = Array<CryptoTyped<TCryptoKey>>;


export type TimestampDuration = string;

export type Timestamp = string;

export interface KeyPair {
    key: PublicKey;
    secret: SecretKey;
}

export type ValueSeqNum = number;

export type ValueSubkey = number;

export type TypedSharedSecretGroup = CryptoTypedGroup<SharedSecret>;

export type TypedSignatureGroup = CryptoTypedGroup<Signature>;

export type TypedKeyPairGroup = CryptoTypedGroup<KeyPair>;

export type TypedSecretGroup = CryptoTypedGroup<SecretKey>;

export type TypedKeyGroup = CryptoTypedGroup<PublicKey>;

export type TypedSharedSecret = CryptoTyped<SharedSecret>;

export type TypedSignature = CryptoTyped<Signature>;

export type TypedKeyPair = CryptoTyped<KeyPair>;

export type TypedSecret = CryptoTyped<SecretKey>;

export type TypedKey = CryptoTyped<PublicKey>;

export type CryptoKind = FourCC;

export interface TableInfo {
    table_name: string;
    io_stats_since_previous: IOStatsInfo;
    io_stats_overall: IOStatsInfo;
    column_count: number;
    columns: ColumnInfo[];
}

export interface IOStatsInfo {
    transactions: AlignedU64;
    reads: AlignedU64;
    cache_reads: AlignedU64;
    writes: AlignedU64;
    bytes_read: ByteCount;
    cache_read_bytes: ByteCount;
    bytes_written: ByteCount;
    started: Timestamp;
    span: TimestampDuration;
}

export interface ColumnInfo {
    key_count: AlignedU64;
}

declare namespace DHTReportScope {
    export type Local = "Local";
    export type SyncGet = "SyncGet";
    export type SyncSet = "SyncSet";
    export type UpdateGet = "UpdateGet";
    export type UpdateSet = "UpdateSet";
}

export type DHTReportScope = "Local" | "SyncGet" | "SyncSet" | "UpdateGet" | "UpdateSet";

export interface DHTRecordReport {
    subkeys: ValueSubkeyRangeSet;
    offline_subkeys: ValueSubkeyRangeSet;
    local_seqs: ValueSeqNum[];
    network_seqs: ValueSeqNum[];
}

export type AlignedU64 = string;

export type ByteCount = string;

export type OperationId = string;

export interface Nonce {
    bytes: number[];
}

export interface Signature {
    bytes: number[];
}

export type CryptoKeyDistance = CryptoKey;

export type RouteId = CryptoKey;

export type SharedSecret = CryptoKey;

export type HashDigest = CryptoKey;

export type SecretKey = CryptoKey;

export type PublicKey = CryptoKey;

export interface CryptoKey {
    bytes: number[];
}

export interface ValueData {
    seq: ValueSeqNum;
    data: Uint8Array;
    writer: PublicKey;
}

export interface VeilidState {
    attachment: VeilidStateAttachment;
    network: VeilidStateNetwork;
    config: VeilidStateConfig;
}

export type VeilidUpdate = ({ kind: "Log" } & VeilidLog) | ({ kind: "AppMessage" } & VeilidAppMessage) | ({ kind: "AppCall" } & VeilidAppCall) | ({ kind: "Attachment" } & VeilidStateAttachment) | ({ kind: "Network" } & VeilidStateNetwork) | ({ kind: "Config" } & VeilidStateConfig) | ({ kind: "RouteChange" } & VeilidRouteChange) | ({ kind: "ValueChange" } & VeilidValueChange) | { kind: "Shutdown" };

export interface VeilidValueChange {
    key: TypedKey;
    subkeys: ValueSubkeyRangeSet;
    count: number;
    value: ValueData | undefined;
}

export interface VeilidStateConfig {
    config: VeilidConfigInner;
}

export interface VeilidRouteChange {
    dead_routes: RouteId[];
    dead_remote_routes: RouteId[];
}

export interface VeilidStateNetwork {
    started: boolean;
    bps_down: ByteCount;
    bps_up: ByteCount;
    peers: PeerTableData[];
}

export interface PeerTableData {
    node_ids: string[];
    peer_address: string;
    peer_stats: PeerStats;
}

export interface VeilidStateAttachment {
    state: AttachmentState;
    public_internet_ready: boolean;
    local_network_ready: boolean;
    uptime: TimestampDuration;
    attached_uptime: TimestampDuration | undefined;
}

declare namespace AttachmentState {
    export type Detached = "Detached";
    export type Attaching = "Attaching";
    export type AttachedWeak = "AttachedWeak";
    export type AttachedGood = "AttachedGood";
    export type AttachedStrong = "AttachedStrong";
    export type FullyAttached = "FullyAttached";
    export type OverAttached = "OverAttached";
    export type Detaching = "Detaching";
}

export type AttachmentState = "Detached" | "Attaching" | "AttachedWeak" | "AttachedGood" | "AttachedStrong" | "FullyAttached" | "OverAttached" | "Detaching";

export interface SafetySpec {
    preferred_route?: string;
    hop_count: number;
    stability: Stability;
    sequencing: Sequencing;
}

type __SafetySelectionSafetySpec = SafetySpec;
type __SafetySelectionSequencing = Sequencing;
declare namespace SafetySelection {
    export type Unsafe = { Unsafe: __SafetySelectionSequencing };
    export type Safe = { Safe: __SafetySelectionSafetySpec };
}

export type SafetySelection = { Unsafe: Sequencing } | { Safe: SafetySpec };

declare namespace Stability {
    export type LowLatency = "LowLatency";
    export type Reliable = "Reliable";
}

export type Stability = "LowLatency" | "Reliable";

declare namespace Sequencing {
    export type NoPreference = "NoPreference";
    export type PreferOrdered = "PreferOrdered";
    export type EnsureOrdered = "EnsureOrdered";
}

export type Sequencing = "NoPreference" | "PreferOrdered" | "EnsureOrdered";

export type ValueSubkeyRangeSet = RangeSetBlaze<ValueSubkey>;

export type DHTSchema = ({ kind: "DFLT" } & DHTSchemaDFLT) | ({ kind: "SMPL" } & DHTSchemaSMPL);

export interface DHTRecordDescriptor {
    key: TypedKey;
    owner: PublicKey;
    owner_secret?: SecretKey;
    schema: DHTSchema;
}

export type VeilidAPIError = { kind: "NotInitialized" } | { kind: "AlreadyInitialized" } | { kind: "Timeout" } | { kind: "TryAgain"; message: string } | { kind: "Shutdown" } | { kind: "InvalidTarget"; message: string } | { kind: "NoConnection"; message: string } | { kind: "KeyNotFound"; key: TypedKey } | { kind: "Internal"; message: string } | { kind: "Unimplemented"; message: string } | { kind: "ParseError"; message: string; value: string } | { kind: "InvalidArgument"; context: string; argument: string; value: string } | { kind: "MissingArgument"; context: string; argument: string } | { kind: "Generic"; message: string };

export interface VeilidConfigInner {
    program_name: string;
    namespace: string;
    capabilities: VeilidConfigCapabilities;
    protected_store: VeilidConfigProtectedStore;
    table_store: VeilidConfigTableStore;
    block_store: VeilidConfigBlockStore;
    network: VeilidConfigNetwork;
}

declare namespace VeilidConfigLogLevel {
    export type Off = "Off";
    export type Error = "Error";
    export type Warn = "Warn";
    export type Info = "Info";
    export type Debug = "Debug";
    export type Trace = "Trace";
}

export type VeilidConfigLogLevel = "Off" | "Error" | "Warn" | "Info" | "Debug" | "Trace";

export interface VeilidConfigCapabilities {
    disable: FourCC[];
}

export interface VeilidConfigProtectedStore {
    allow_insecure_fallback: boolean;
    always_use_insecure_storage: boolean;
    directory: string;
    delete: boolean;
    device_encryption_key_password: string;
    new_device_encryption_key_password?: string;
}

export interface VeilidConfigBlockStore {
    directory: string;
    delete: boolean;
}

export interface VeilidConfigTableStore {
    directory: string;
    delete: boolean;
}

export interface VeilidConfigNetwork {
    connection_initial_timeout_ms: number;
    connection_inactivity_timeout_ms: number;
    max_connections_per_ip4: number;
    max_connections_per_ip6_prefix: number;
    max_connections_per_ip6_prefix_size: number;
    max_connection_frequency_per_min: number;
    client_allowlist_timeout_ms: number;
    reverse_connection_receipt_time_ms: number;
    hole_punch_receipt_time_ms: number;
    network_key_password?: string;
    routing_table: VeilidConfigRoutingTable;
    rpc: VeilidConfigRPC;
    dht: VeilidConfigDHT;
    upnp: boolean;
    detect_address_changes: boolean;
    restricted_nat_retries: number;
    tls: VeilidConfigTLS;
    application: VeilidConfigApplication;
    protocol: VeilidConfigProtocol;
}

export interface VeilidConfigRoutingTable {
    node_id: TypedKeyGroup;
    node_id_secret: TypedSecretGroup;
    bootstrap: string[];
    limit_over_attached: number;
    limit_fully_attached: number;
    limit_attached_strong: number;
    limit_attached_good: number;
    limit_attached_weak: number;
}

export interface VeilidConfigRPC {
    concurrency: number;
    queue_size: number;
    max_timestamp_behind_ms?: number;
    max_timestamp_ahead_ms?: number;
    timeout_ms: number;
    max_route_hop_count: number;
    default_route_hop_count: number;
}

export interface VeilidConfigDHT {
    max_find_node_count: number;
    resolve_node_timeout_ms: number;
    resolve_node_count: number;
    resolve_node_fanout: number;
    get_value_timeout_ms: number;
    get_value_count: number;
    get_value_fanout: number;
    set_value_timeout_ms: number;
    set_value_count: number;
    set_value_fanout: number;
    min_peer_count: number;
    min_peer_refresh_time_ms: number;
    validate_dial_info_receipt_time_ms: number;
    local_subkey_cache_size: number;
    local_max_subkey_cache_memory_mb: number;
    remote_subkey_cache_size: number;
    remote_max_records: number;
    remote_max_subkey_cache_memory_mb: number;
    remote_max_storage_space_mb: number;
    public_watch_limit: number;
    member_watch_limit: number;
    max_watch_expiration_ms: number;
}

export interface VeilidConfigTLS {
    certificate_path: string;
    private_key_path: string;
    connection_initial_timeout_ms: number;
}

export interface VeilidConfigProtocol {
    udp: VeilidConfigUDP;
    tcp: VeilidConfigTCP;
    ws: VeilidConfigWS;
    wss: VeilidConfigWSS;
}

export interface VeilidConfigWSS {
    connect: boolean;
    listen: boolean;
    max_connections: number;
    listen_address: string;
    path: string;
    url?: string;
}

export interface VeilidConfigWS {
    connect: boolean;
    listen: boolean;
    max_connections: number;
    listen_address: string;
    path: string;
    url?: string;
}

export interface VeilidConfigTCP {
    connect: boolean;
    listen: boolean;
    max_connections: number;
    listen_address: string;
    public_address?: string;
}

export interface VeilidConfigUDP {
    enabled: boolean;
    socket_pool_size: number;
    listen_address: string;
    public_address?: string;
}

export interface VeilidConfigApplication {
    https: VeilidConfigHTTPS;
    http: VeilidConfigHTTP;
}

export interface VeilidConfigHTTP {
    enabled: boolean;
    listen_address: string;
    path: string;
    url?: string;
}

export interface VeilidConfigHTTPS {
    enabled: boolean;
    listen_address: string;
    path: string;
    url?: string;
}

export interface VeilidLog {
    log_level: VeilidLogLevel;
    message: string;
    backtrace?: string;
}

declare namespace VeilidLogLevel {
    export type Error = "Error";
    export type Warn = "Warn";
    export type Info = "Info";
    export type Debug = "Debug";
    export type Trace = "Trace";
}

export type VeilidLogLevel = "Error" | "Warn" | "Info" | "Debug" | "Trace";

export interface PeerStats {
    time_added: Timestamp;
    rpc_stats?: RPCStats;
    latency?: LatencyStats | undefined;
    transfer?: TransferStatsDownUp;
    state?: StateStats;
}

export interface RPCStats {
    messages_sent: number;
    messages_rcvd: number;
    questions_in_flight: number;
    last_question_ts: Timestamp | undefined;
    last_seen_ts: Timestamp | undefined;
    first_consecutive_seen_ts: Timestamp | undefined;
    failed_to_send: number;
    recent_lost_answers_unordered?: number;
    recent_lost_answers_ordered?: number;
    answer_unordered?: AnswerStats;
    answer_ordered?: AnswerStats;
}

export interface AnswerStats {
    span: TimestampDuration;
    questions: number;
    answers: number;
    lost_answers: number;
    consecutive_answers_maximum: number;
    consecutive_answers_average: number;
    consecutive_answers_minimum: number;
    consecutive_lost_answers_maximum: number;
    consecutive_lost_answers_average: number;
    consecutive_lost_answers_minimum: number;
}

export interface StateReasonStats {
    can_not_send: TimestampDuration;
    too_many_lost_answers: TimestampDuration;
    no_ping_response: TimestampDuration;
    failed_to_send: TimestampDuration;
    lost_answers: TimestampDuration;
    not_seen_consecutively: TimestampDuration;
    in_unreliable_ping_span: TimestampDuration;
}

export interface StateStats {
    span: TimestampDuration;
    reliable: TimestampDuration;
    unreliable: TimestampDuration;
    dead: TimestampDuration;
    punished: TimestampDuration;
    reason?: StateReasonStats;
}

export interface TransferStatsDownUp {
    down: TransferStats;
    up: TransferStats;
}

export interface TransferStats {
    total: ByteCount;
    maximum: ByteCount;
    average: ByteCount;
    minimum: ByteCount;
}

export interface LatencyStats {
    fastest: TimestampDuration;
    average: TimestampDuration;
    slowest: TimestampDuration;
    tm90?: TimestampDuration;
    tm75?: TimestampDuration;
    p90?: TimestampDuration;
    p75?: TimestampDuration;
}

export interface DHTSchemaSMPL {
    o_cnt: number;
    members: DHTSchemaSMPLMember[];
}

export interface DHTSchemaSMPLMember {
    m_key: PublicKey;
    m_cnt: number;
}

export interface DHTSchemaDFLT {
    o_cnt: number;
}

export interface VeilidAppCall {
    sender?: TypedKey;
    route_id?: string;
    message: Uint8Array;
    call_id: OperationId;
}

export interface VeilidAppMessage {
    sender?: string;
    route_id?: string;
    message: Uint8Array;
}

export class VeilidRoutingContext {
  free(): void;
  /**
   * Create a new VeilidRoutingContext, without any privacy or sequencing settings.
   */
  constructor();
  /**
   * Same as `new VeilidRoutingContext()` except easier to chain.
   */
  static create(): VeilidRoutingContext;
  /**
   * Allocate a new private route set with default cryptography and network options.
   * Returns a route id and a publishable 'blob' with the route encrypted with each crypto kind.
   * Those nodes importing the blob will have their choice of which crypto kind to use.
   *
   * Returns a route id and 'blob' that can be published over some means (DHT or otherwise) to be imported by another Veilid node.
   */
  static newPrivateRoute(): Promise<VeilidRouteBlob>;
  /**
   * Import a private route blob as a remote private route.
   *
   * Returns a route id that can be used to send private messages to the node creating this route.
   */
  importRemotePrivateRoute(blob: string): CryptoKey;
  /**
   * Allocate a new private route and specify a specific cryptosystem, stability and sequencing preference.
   * Returns a route id and a publishable 'blob' with the route encrypted with each crypto kind.
   * Those nodes importing the blob will have their choice of which crypto kind to use.
   *
   * Returns a route id and 'blob' that can be published over some means (DHT or otherwise) to be imported by another Veilid node.
   */
  static newCustomPrivateRoute(stability: Stability, sequencing: Sequencing): Promise<VeilidRouteBlob>;
  /**
   * Release either a locally allocated or remotely imported private route.
   *
   * This will deactivate the route and free its resources and it can no longer be sent to or received from.
   */
  static releasePrivateRoute(route_id: string): void;
  /**
   * Respond to an AppCall received over a VeilidUpdate::AppCall.
   *
   * * `call_id` - specifies which call to reply to, and it comes from a VeilidUpdate::AppCall, specifically the VeilidAppCall::id() value.
   * * `message` - is an answer blob to be returned by the remote node's RoutingContext::app_call() function, and may be up to 32768 bytes
   */
  static appCallReply(call_id: string, message: Uint8Array): Promise<void>;
  /**
   * Turn on sender privacy, enabling the use of safety routes. This is the default and
   * calling this function is only necessary if you have previously disable safety or used other parameters.
   * Returns a new instance of VeilidRoutingContext - does not mutate.
   *
   * Default values for hop count, stability and sequencing preferences are used.
   *
   * * Hop count default is dependent on config, but is set to 1 extra hop.
   * * Stability default is to choose 'low latency' routes, preferring them over long-term reliability.
   * * Sequencing default is to have no preference for ordered vs unordered message delivery
   *
   * To customize the safety selection in use, use [VeilidRoutingContext::withSafety].
   */
  withDefaultSafety(): VeilidRoutingContext;
  /**
   * Use a custom [SafetySelection]. Can be used to disable safety via [SafetySelection::Unsafe]
   * Returns a new instance of VeilidRoutingContext - does not mutate.
   */
  withSafety(safety_selection: SafetySelection): VeilidRoutingContext;
  /**
   * Use a specified `Sequencing` preference.
   * Returns a new instance of VeilidRoutingContext - does not mutate.
   */
  withSequencing(sequencing: Sequencing): VeilidRoutingContext;
  /**
   * Get the safety selection in use on this routing context
   * @returns the SafetySelection currently in use if successful.
   */
  safety(): SafetySelection;
  /**
   * App-level unidirectional message that does not expect any value to be returned.
   *
   * Veilid apps may use this for arbitrary message passing.
   *
   * @param {string} target - can be either a direct node id or a private route.
   * @param {string} message - an arbitrary message blob of up to `32768` bytes.
   */
  appMessage(target_string: string, message: Uint8Array): Promise<void>;
  /**
   * App-level bidirectional call that expects a response to be returned.
   *
   * Veilid apps may use this for arbitrary message passing.
   *
   * @param {string} target_string - can be either a direct node id or a private route.
   * @param {Uint8Array} message - an arbitrary message blob of up to `32768` bytes.
   * @returns {Uint8Array} an answer blob of up to `32768` bytes.
   */
  appCall(target_string: string, request: Uint8Array): Promise<Uint8Array>;
  /**
   * DHT Records
   * Deterministicly builds the record key for a given schema and owner public key
   */
  getDhtRecordKey(schema: DHTSchema, owner: string, kind?: string | null): Promise<string>;
  /**
   * Creates a new DHT record
   *
   * The record is considered 'open' after the create operation succeeds.
   * * 'schema' - the schema to use when creating the DHT record
   * * 'owner' - optionally specify an owner keypair to use. If you leave this as None then a random one will be generated
   * * 'kind' - specify a cryptosystem kind to use. Normally you will leave this as None to choose the 'best' cryptosystem available.
   * Returns the newly allocated DHT record's key if successful.   
   *
   * Note: if you pass in an owner keypair this call is a deterministic! This means that if you try to create a new record for a given owner and schema that already exists it *will* fail.
   */
  createDhtRecord(schema: DHTSchema, owner?: string | null, kind?: string | null): Promise<DHTRecordDescriptor>;
  /**
   * Opens a DHT record at a specific key.
   *
   * Associates a 'default_writer' secret if one is provided to provide writer capability. The
   * writer can be overridden if specified here via the set_dht_value writer.
   *
   * Records may only be opened or created. If a record is re-opened it will use the new writer and routing context
   * ignoring the settings of the last time it was opened. This allows one to open a record a second time
   * without first closing it, which will keep the active 'watches' on the record but change the default writer or
   * safety selection.
   *
   * @returns the DHT record descriptor for the opened record if successful.
   * @param {string} key - key of the DHT record.
   * @param {string} default_writer - Stringified key pair, in the form of `key:secret` where `key` and `secret` are base64Url encoded.
   */
  openDhtRecord(key: string, default_writer?: string | null): Promise<DHTRecordDescriptor>;
  /**
   * Closes a DHT record at a specific key that was opened with create_dht_record or open_dht_record.
   *
   * Closing a record allows you to re-open it with a different routing context
   */
  closeDhtRecord(key: string): Promise<void>;
  /**
   * Deletes a DHT record at a specific key.
   *
   * If the record is opened, it must be closed before it is deleted.
   * Deleting a record does not delete it from the network, but will remove the storage of the record
   * locally, and will prevent its value from being refreshed on the network by this node.
   */
  deleteDhtRecord(key: string): Promise<void>;
  /**
   * Gets the latest value of a subkey.
   *
   * May pull the latest value from the network, but by settings 'force_refresh' you can force a network data refresh.
   *
   * Returns `undefined` if the value subkey has not yet been set.
   * Returns a Uint8Array of `data` if the value subkey has valid data.
   */
  getDhtValue(key: string, subkey: number, forceRefresh: boolean): Promise<ValueData | undefined>;
  /**
   * Pushes a changed subkey value to the network.
   * The DHT record must first by opened via open_dht_record or create_dht_record.
   *
   * The writer, if specified, will override the 'default_writer' specified when the record is opened.
   *
   * Returns `undefined` if the value was successfully put.
   * Returns a Uint8Array of `data` if the value put was older than the one available on the network.
   */
  setDhtValue(key: string, subkey: number, data: Uint8Array, writer?: string | null): Promise<ValueData | undefined>;
  /**
   * Add or update a watch to a DHT value that informs the user via an VeilidUpdate::ValueChange callback when the record has subkeys change.
   * One remote node will be selected to perform the watch and it will offer an expiration time based on a suggestion, and make an attempt to
   * continue to report changes via the callback. Nodes that agree to doing watches will be put on our 'ping' list to ensure they are still around
   * otherwise the watch will be cancelled and will have to be re-watched.
   *
   * There is only one watch permitted per record. If a change to a watch is desired, the previous one will be overwritten.
   * * `key` is the record key to watch. it must first be opened for reading or writing.
   * * `subkeys` is the the range of subkeys to watch. The range must not exceed 512 discrete non-overlapping or adjacent subranges. If no range is specified, this is equivalent to watching the entire range of subkeys.
   * * `expiration` is the desired timestamp of when to automatically terminate the watch, in microseconds. If this value is less than `network.rpc.timeout_ms` milliseconds in the future, this function will return an error immediately.
   * * `count` is the number of times the watch will be sent, maximum. A zero value here is equivalent to a cancellation.
   *
   * Returns a timestamp of when the watch will expire. All watches are guaranteed to expire at some point in the future,
   * and the returned timestamp will be no later than the requested expiration, but -may- be before the requested expiration.
   * If the returned timestamp is zero it indicates that the watch creation or update has failed. In the case of a faild update, the watch is considered cancelled.
   *
   * DHT watches are accepted with the following conditions:
   * * First-come first-served basis for arbitrary unauthenticated readers, up to network.dht.public_watch_limit per record
   * * If a member (either the owner or a SMPL schema member) has opened the key for writing (even if no writing is performed) then the watch will be signed and guaranteed network.dht.member_watch_limit per writer
   *
   * Members can be specified via the SMPL schema and do not need to allocate writable subkeys in order to offer a member watch capability.
   */
  watchDhtValues(key: string, subkeys?: ValueSubkeyRangeSet | null, expiration?: string | null, count?: number | null): Promise<string>;
  /**
   * Cancels a watch early
   *
   * This is a convenience function that cancels watching all subkeys in a range. The subkeys specified here
   * are subtracted from the watched subkey range. If no range is specified, this is equivalent to cancelling the entire range of subkeys.
   * Only the subkey range is changed, the expiration and count remain the same.
   * If no subkeys remain, the watch is entirely cancelled and will receive no more updates.
   *
   * Returns true if there is any remaining watch for this record
   * Returns false if the entire watch has been cancelled
   */
  cancelDhtWatch(key: string, subkeys?: ValueSubkeyRangeSet | null): Promise<boolean>;
  /**
   * Inspects a DHT record for subkey state.
   * This is useful for checking if you should push new subkeys to the network, or retrieve the current state of a record from the network
   * to see what needs updating locally.
   *
   * * `key` is the record key to watch. it must first be opened for reading or writing.
   * * `subkeys` is the the range of subkeys to inspect. The range must not exceed 512 discrete non-overlapping or adjacent subranges.
   *    If no range is specified, this is equivalent to inspecting the entire range of subkeys. In total, the list of subkeys returned will be truncated at 512 elements.
   * * `scope` is what kind of range the inspection has:
   *
   *   - DHTReportScope::Local
   *     Results will be only for a locally stored record.
   *     Useful for seeing what subkeys you have locally and which ones have not been retrieved
   *
   *   - DHTReportScope::SyncGet
   *     Return the local sequence numbers and the network sequence numbers with GetValue fanout parameters
   *     Provides an independent view of both the local sequence numbers and the network sequence numbers for nodes that
   *     would be reached as if the local copy did not exist locally.
   *     Useful for determining if the current local copy should be updated from the network.
   *
   *   - DHTReportScope::SyncSet
   *     Return the local sequence numbers and the network sequence numbers with SetValue fanout parameters
   *     Provides an independent view of both the local sequence numbers and the network sequence numbers for nodes that
   *     would be reached as if the local copy did not exist locally.
   *     Useful for determining if the unchanged local copy should be pushed to the network.
   *
   *   - DHTReportScope::UpdateGet
   *     Return the local sequence numbers and the network sequence numbers with GetValue fanout parameters
   *     Provides an view of both the local sequence numbers and the network sequence numbers for nodes that
   *     would be reached as if a GetValue operation were being performed, including accepting newer values from the network.
   *     Useful for determining which subkeys would change with a GetValue operation
   *
   *   - DHTReportScope::UpdateSet
   *     Return the local sequence numbers and the network sequence numbers with SetValue fanout parameters
   *     Provides an view of both the local sequence numbers and the network sequence numbers for nodes that
   *     would be reached as if a SetValue operation were being performed, including accepting newer values from the network.
   *     This simulates a SetValue with the initial sequence number incremented by 1, like a real SetValue would when updating.
   *     Useful for determine which subkeys would change with an SetValue operation
   *
   * Returns a DHTRecordReport with the subkey ranges that were returned that overlapped the schema, and sequence numbers for each of the subkeys in the range.
   */
  inspectDhtRecord(key: string, subkeys?: ValueSubkeyRangeSet | null, scope?: DHTReportScope | null): Promise<DHTRecordReport>;
}
export class VeilidTableDB {
  free(): void;
  /**
   * If the column count is greater than an existing TableDB's column count,
   * the database will be upgraded to add the missing columns.
   */
  constructor(tableName: string, columnCount: number);
  /**
   * Get or create the TableDB database table.
   * This is called automatically when performing actions on the TableDB.
   */
  openTable(): Promise<void>;
  /**
   * Delete this TableDB.
   */
  deleteTable(): Promise<boolean>;
  /**
   * Read a key from a column in the TableDB immediately.
   */
  load(columnId: number, key: Uint8Array): Promise<Uint8Array | undefined>;
  /**
   * Store a key with a value in a column in the TableDB.
   * Performs a single transaction immediately.
   */
  store(columnId: number, key: Uint8Array, value: Uint8Array): Promise<void>;
  /**
   * Delete key with from a column in the TableDB.
   */
  delete(columnId: number, key: Uint8Array): Promise<Uint8Array | undefined>;
  /**
   * Get the list of keys in a column of the TableDB.
   *
   * Returns an array of Uint8Array keys.
   */
  getKeys(columnId: number): Promise<Uint8Array[]>;
  /**
   * Start a TableDB write transaction.
   * The transaction object must be committed or rolled back before dropping.
   */
  createTransaction(): Promise<VeilidTableDBTransaction>;
}
export class VeilidTableDBTransaction {
  free(): void;
  /**
   * Don't use this constructor directly.
   * Use `.createTransaction()` on an instance of `VeilidTableDB` instead.
   * @deprecated
   */
  constructor();
  /**
   * Commit the transaction. Performs all actions atomically.
   */
  commit(): Promise<void>;
  /**
   * Rollback the transaction. Does nothing to the TableDB.
   */
  rollback(): void;
  /**
   * Store a key with a value in a column in the TableDB.
   * Does not modify TableDB until `.commit()` is called.
   */
  store(col: number, key: Uint8Array, value: Uint8Array): void;
  /**
   * Delete key with from a column in the TableDB
   */
  deleteKey(col: number, key: Uint8Array): void;
}
export class veilidClient {
  private constructor();
  free(): void;
  static initializeCore(platformConfig: VeilidWASMConfig): Promise<void>;
  /**
   * Initialize a Veilid node, with the configuration in JSON format
   *
   * Must be called only once at the start of an application
   *
   * @param {UpdateVeilidFunction} update_callback_js - called when internal state of the Veilid node changes, for example, when app-level messages are received, when private routes die and need to be reallocated, or when routing table states change
   * @param {string} json_config - called at startup to supply a JSON configuration object.
   */
  static startupCore(update_callback_js: UpdateVeilidFunction, json_config: string): Promise<void>;
  static changeLogLevel(layer: string, log_level: VeilidConfigLogLevel): void;
  static changeLogIgnore(layer: string, changes: string[]): void;
  /**
   * Shut down Veilid and terminate the API.
   */
  static shutdownCore(): Promise<void>;
  /**
   * Get a full copy of the current state of Veilid.
   */
  static getState(): Promise<VeilidState>;
  /**
   * Connect to the network.
   */
  static attach(): Promise<void>;
  /**
   * Disconnect from the network.
   */
  static detach(): Promise<void>;
  /**
   * Get the current timestamp, in string format
   */
  static now(): string;
  /**
   * Execute an 'internal debug command'.
   */
  static debug(command: string): Promise<string>;
  /**
   * Return the cargo package version of veilid-core, in object format.
   */
  static version(): VeilidVersion;
  /**
   * Return the cargo package version of veilid-core, in string format.
   */
  static versionString(): string;
  /**
   * Return the default veilid configuration, in string format
   */
  static defaultConfig(): string;
}
export class veilidCrypto {
  private constructor();
  free(): void;
  static validCryptoKinds(): string[];
  static bestCryptoKind(): string;
  static cachedDh(kind: string, key: string, secret: string): string;
  static computeDh(kind: string, key: string, secret: string): string;
  static generateSharedSecret(kind: string, key: string, secret: string, domain: Uint8Array): string;
  static randomBytes(kind: string, len: number): Uint8Array;
  static defaultSaltLength(kind: string): number;
  static hashPassword(kind: string, password: Uint8Array, salt: Uint8Array): string;
  static verifyPassword(kind: string, password: Uint8Array, password_hash: string): boolean;
  static deriveSharedSecret(kind: string, password: Uint8Array, salt: Uint8Array): string;
  static randomNonce(kind: string): string;
  static randomSharedSecret(kind: string): string;
  static verifySignatures(node_ids: string[], data: Uint8Array, signatures: string[]): string[] | undefined;
  static generateSignatures(data: Uint8Array, key_pairs: string[]): string[];
  static generateKeyPair(kind: string): string;
  static generateHash(kind: string, data: Uint8Array): string;
  static validateKeyPair(kind: string, key: string, secret: string): boolean;
  static validateHash(kind: string, data: Uint8Array, hash: string): boolean;
  static distance(kind: string, key1: string, key2: string): string;
  static sign(kind: string, key: string, secret: string, data: Uint8Array): string;
  static verify(kind: string, key: string, data: Uint8Array, signature: string): boolean;
  static aeadOverhead(kind: string): number;
  static decryptAead(kind: string, body: Uint8Array, nonce: string, shared_secret: string, associated_data?: Uint8Array | null): Uint8Array;
  static encryptAead(kind: string, body: Uint8Array, nonce: string, shared_secret: string, associated_data?: Uint8Array | null): Uint8Array;
  static cryptNoAuth(kind: string, body: Uint8Array, nonce: string, shared_secret: string): Uint8Array;
  /**
   * Length of a crypto key in bytes
   */
  static readonly CRYPTO_KEY_LENGTH: number;
  /**
   * Length of a crypto key in bytes after encoding to base64url
   */
  static readonly CRYPTO_KEY_LENGTH_ENCODED: number;
  /**
   * Length of a hash digest in bytes
   */
  static readonly HASH_DIGEST_LENGTH: number;
  /**
   * Length of a hash digest in bytes after encoding to base64url
   */
  static readonly HASH_DIGEST_LENGTH_ENCODED: number;
  /**
   * Length of a nonce in bytes
   */
  static readonly NONCE_LENGTH: number;
  /**
   * Length of a nonce in bytes after encoding to base64url
   */
  static readonly NONCE_LENGTH_ENCODED: number;
  /**
   * Length of a crypto key in bytes
   */
  static readonly PUBLIC_KEY_LENGTH: number;
  /**
   * Length of a crypto key in bytes after encoding to base64url
   */
  static readonly PUBLIC_KEY_LENGTH_ENCODED: number;
  /**
   * Length of a route id in bytes
   */
  static readonly ROUTE_ID_LENGTH: number;
  /**
   * Length of a route id in bytes after encoding to base64url
   */
  static readonly ROUTE_ID_LENGTH_ENCODED: number;
  /**
   * Length of a secret key in bytes
   */
  static readonly SECRET_KEY_LENGTH: number;
  /**
   * Length of a secret key in bytes after encoding to base64url
   */
  static readonly SECRET_KEY_LENGTH_ENCODED: number;
  /**
   * Length of a shared secret in bytes
   */
  static readonly SHARED_SECRET_LENGTH: number;
  /**
   * Length of a shared secret in bytes after encoding to base64url
   */
  static readonly SHARED_SECRET_LENGTH_ENCODED: number;
  /**
   * Length of a signature in bytes
   */
  static readonly SIGNATURE_LENGTH: number;
  /**
   * Length of a signature in bytes after encoding to base64url
   */
  static readonly SIGNATURE_LENGTH_ENCODED: number;
}

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
  readonly memory: WebAssembly.Memory;
  readonly initialize_veilid_wasm: () => void;
  readonly initialize_veilid_core: (a: number, b: number) => void;
  readonly change_log_level: (a: number, b: number, c: number, d: number) => void;
  readonly change_log_ignore: (a: number, b: number, c: number, d: number) => void;
  readonly startup_veilid_core: (a: any, b: number, c: number) => any;
  readonly get_veilid_state: () => any;
  readonly attach: () => any;
  readonly detach: () => any;
  readonly shutdown_veilid_core: () => any;
  readonly routing_context: () => any;
  readonly release_routing_context: (a: number) => number;
  readonly routing_context_with_default_safety: (a: number) => number;
  readonly routing_context_with_safety: (a: number, b: number, c: number) => number;
  readonly routing_context_with_sequencing: (a: number, b: number, c: number) => number;
  readonly routing_context_safety: (a: number) => any;
  readonly routing_context_app_call: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly routing_context_app_message: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly routing_context_create_dht_record: (a: number, b: number, c: number, d: number, e: number, f: number) => any;
  readonly routing_context_open_dht_record: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly routing_context_close_dht_record: (a: number, b: number, c: number) => any;
  readonly routing_context_delete_dht_record: (a: number, b: number, c: number) => any;
  readonly routing_context_get_dht_value: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly routing_context_set_dht_value: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => any;
  readonly routing_context_watch_dht_values: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => any;
  readonly routing_context_cancel_dht_watch: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly routing_context_inspect_dht_record: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => any;
  readonly new_private_route: () => any;
  readonly new_custom_private_route: (a: number, b: number, c: number, d: number) => any;
  readonly import_remote_private_route: (a: number, b: number) => any;
  readonly release_private_route: (a: number, b: number) => any;
  readonly app_call_reply: (a: number, b: number, c: number, d: number) => any;
  readonly open_table_db: (a: number, b: number, c: number) => any;
  readonly release_table_db: (a: number) => number;
  readonly delete_table_db: (a: number, b: number) => any;
  readonly table_db_get_column_count: (a: number) => number;
  readonly table_db_get_keys: (a: number, b: number) => any;
  readonly table_db_transact: (a: number) => number;
  readonly release_table_db_transaction: (a: number) => number;
  readonly table_db_transaction_commit: (a: number) => any;
  readonly table_db_transaction_rollback: (a: number) => any;
  readonly table_db_transaction_store: (a: number, b: number, c: number, d: number, e: number, f: number) => any;
  readonly table_db_transaction_delete: (a: number, b: number, c: number, d: number) => any;
  readonly table_db_store: (a: number, b: number, c: number, d: number, e: number, f: number) => any;
  readonly table_db_load: (a: number, b: number, c: number, d: number) => any;
  readonly table_db_delete: (a: number, b: number, c: number, d: number) => any;
  readonly valid_crypto_kinds: () => [number, number];
  readonly best_crypto_kind: () => number;
  readonly verify_signatures: (a: number, b: number, c: number, d: number, e: number, f: number) => any;
  readonly generate_signatures: (a: number, b: number, c: number, d: number) => any;
  readonly generate_key_pair: (a: number) => any;
  readonly crypto_cached_dh: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly crypto_compute_dh: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly crypto_generate_shared_secret: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => any;
  readonly crypto_random_bytes: (a: number, b: number) => any;
  readonly crypto_default_salt_length: (a: number) => any;
  readonly crypto_hash_password: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly crypto_verify_password: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly crypto_derive_shared_secret: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly crypto_random_nonce: (a: number) => any;
  readonly crypto_random_shared_secret: (a: number) => any;
  readonly crypto_generate_key_pair: (a: number) => any;
  readonly crypto_generate_hash: (a: number, b: number, c: number) => any;
  readonly crypto_validate_key_pair: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly crypto_validate_hash: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly crypto_distance: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly crypto_sign: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => any;
  readonly crypto_verify: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => any;
  readonly crypto_aead_overhead: (a: number) => any;
  readonly crypto_decrypt_aead: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => any;
  readonly crypto_encrypt_aead: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => any;
  readonly crypto_crypt_no_auth: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => any;
  readonly now: () => [number, number];
  readonly debug: (a: number, b: number) => any;
  readonly veilid_version_string: () => [number, number];
  readonly veilid_version: () => any;
  readonly default_veilid_config: () => [number, number];
  readonly __wbg_veilidclient_free: (a: number, b: number) => void;
  readonly veilidclient_initializeCore: (a: any) => any;
  readonly veilidclient_startupCore: (a: any, b: number, c: number) => any;
  readonly veilidclient_changeLogLevel: (a: number, b: number, c: any) => void;
  readonly veilidclient_changeLogIgnore: (a: number, b: number, c: number, d: number) => void;
  readonly veilidclient_shutdownCore: () => any;
  readonly veilidclient_getState: () => any;
  readonly veilidclient_attach: () => any;
  readonly veilidclient_detach: () => any;
  readonly veilidclient_now: () => [number, number];
  readonly veilidclient_debug: (a: number, b: number) => any;
  readonly veilidclient_version: () => any;
  readonly veilidclient_versionString: () => [number, number];
  readonly veilidclient_defaultConfig: () => [number, number];
  readonly __wbg_veilidcrypto_free: (a: number, b: number) => void;
  readonly veilidcrypto_validCryptoKinds: () => any;
  readonly veilidcrypto_bestCryptoKind: () => [number, number];
  readonly veilidcrypto_cachedDh: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
  readonly veilidcrypto_computeDh: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
  readonly veilidcrypto_generateSharedSecret: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => [number, number, number, number];
  readonly veilidcrypto_randomBytes: (a: number, b: number, c: number) => [number, number, number, number];
  readonly veilidcrypto_defaultSaltLength: (a: number, b: number) => [number, number, number];
  readonly veilidcrypto_hashPassword: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
  readonly veilidcrypto_verifyPassword: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
  readonly veilidcrypto_deriveSharedSecret: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
  readonly veilidcrypto_randomNonce: (a: number, b: number) => [number, number, number, number];
  readonly veilidcrypto_randomSharedSecret: (a: number, b: number) => [number, number, number, number];
  readonly veilidcrypto_verifySignatures: (a: any, b: number, c: number, d: any) => [number, number, number];
  readonly veilidcrypto_generateSignatures: (a: number, b: number, c: any) => [number, number, number];
  readonly veilidcrypto_generateKeyPair: (a: number, b: number) => [number, number, number, number];
  readonly veilidcrypto_generateHash: (a: number, b: number, c: number, d: number) => [number, number, number, number];
  readonly veilidcrypto_validateKeyPair: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
  readonly veilidcrypto_validateHash: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number];
  readonly veilidcrypto_distance: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number, number, number];
  readonly veilidcrypto_sign: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => [number, number, number, number];
  readonly veilidcrypto_verify: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => [number, number, number];
  readonly veilidcrypto_aeadOverhead: (a: number, b: number) => [number, number, number];
  readonly veilidcrypto_decryptAead: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number) => [number, number, number, number];
  readonly veilidcrypto_encryptAead: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number) => [number, number, number, number];
  readonly veilidcrypto_cryptNoAuth: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => [number, number, number, number];
  readonly veilidcrypto_CRYPTO_KEY_LENGTH: () => number;
  readonly veilidcrypto_CRYPTO_KEY_LENGTH_ENCODED: () => number;
  readonly veilidcrypto_NONCE_LENGTH: () => number;
  readonly veilidcrypto_SIGNATURE_LENGTH: () => number;
  readonly veilidcrypto_SIGNATURE_LENGTH_ENCODED: () => number;
  readonly __wbg_veilidroutingcontext_free: (a: number, b: number) => void;
  readonly veilidroutingcontext_create: () => [number, number, number];
  readonly veilidroutingcontext_newPrivateRoute: () => any;
  readonly veilidroutingcontext_importRemotePrivateRoute: (a: number, b: number, c: number) => [number, number, number];
  readonly veilidroutingcontext_newCustomPrivateRoute: (a: any, b: any) => any;
  readonly veilidroutingcontext_releasePrivateRoute: (a: number, b: number) => [number, number];
  readonly veilidroutingcontext_appCallReply: (a: number, b: number, c: number, d: number) => any;
  readonly veilidroutingcontext_withDefaultSafety: (a: number) => [number, number, number];
  readonly veilidroutingcontext_withSafety: (a: number, b: any) => [number, number, number];
  readonly veilidroutingcontext_withSequencing: (a: number, b: any) => [number, number, number];
  readonly veilidroutingcontext_safety: (a: number) => [number, number, number];
  readonly veilidroutingcontext_appMessage: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly veilidroutingcontext_appCall: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly veilidroutingcontext_getDhtRecordKey: (a: number, b: any, c: number, d: number, e: number, f: number) => any;
  readonly veilidroutingcontext_createDhtRecord: (a: number, b: any, c: number, d: number, e: number, f: number) => any;
  readonly veilidroutingcontext_openDhtRecord: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly veilidroutingcontext_closeDhtRecord: (a: number, b: number, c: number) => any;
  readonly veilidroutingcontext_deleteDhtRecord: (a: number, b: number, c: number) => any;
  readonly veilidroutingcontext_getDhtValue: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly veilidroutingcontext_setDhtValue: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => any;
  readonly veilidroutingcontext_watchDhtValues: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => any;
  readonly veilidroutingcontext_cancelDhtWatch: (a: number, b: number, c: number, d: number) => any;
  readonly veilidroutingcontext_inspectDhtRecord: (a: number, b: number, c: number, d: number, e: number) => any;
  readonly __wbg_veilidtabledb_free: (a: number, b: number) => void;
  readonly veilidtabledb_new: (a: number, b: number, c: number) => number;
  readonly veilidtabledb_openTable: (a: number) => any;
  readonly veilidtabledb_deleteTable: (a: number) => any;
  readonly veilidtabledb_load: (a: number, b: number, c: number, d: number) => any;
  readonly veilidtabledb_store: (a: number, b: number, c: number, d: number, e: number, f: number) => any;
  readonly veilidtabledb_delete: (a: number, b: number, c: number, d: number) => any;
  readonly veilidtabledb_getKeys: (a: number, b: number) => any;
  readonly veilidtabledb_createTransaction: (a: number) => any;
  readonly __wbg_veilidtabledbtransaction_free: (a: number, b: number) => void;
  readonly veilidtabledbtransaction_new: () => number;
  readonly veilidtabledbtransaction_commit: (a: number) => any;
  readonly veilidtabledbtransaction_rollback: (a: number) => [number, number];
  readonly veilidtabledbtransaction_store: (a: number, b: number, c: number, d: number, e: number, f: number) => [number, number];
  readonly veilidtabledbtransaction_deleteKey: (a: number, b: number, c: number, d: number) => [number, number];
  readonly veilidcrypto_HASH_DIGEST_LENGTH: () => number;
  readonly veilidcrypto_HASH_DIGEST_LENGTH_ENCODED: () => number;
  readonly veilidcrypto_NONCE_LENGTH_ENCODED: () => number;
  readonly veilidcrypto_PUBLIC_KEY_LENGTH: () => number;
  readonly veilidcrypto_PUBLIC_KEY_LENGTH_ENCODED: () => number;
  readonly veilidcrypto_ROUTE_ID_LENGTH: () => number;
  readonly veilidcrypto_ROUTE_ID_LENGTH_ENCODED: () => number;
  readonly veilidcrypto_SECRET_KEY_LENGTH: () => number;
  readonly veilidcrypto_SECRET_KEY_LENGTH_ENCODED: () => number;
  readonly veilidcrypto_SHARED_SECRET_LENGTH: () => number;
  readonly veilidcrypto_SHARED_SECRET_LENGTH_ENCODED: () => number;
  readonly veilidroutingcontext_new: () => [number, number, number];
  readonly main_rs: () => void;
  readonly __wbindgen_malloc: (a: number, b: number) => number;
  readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
  readonly __wbindgen_exn_store: (a: number) => void;
  readonly __externref_table_alloc: () => number;
  readonly __wbindgen_export_4: WebAssembly.Table;
  readonly __wbindgen_free: (a: number, b: number, c: number) => void;
  readonly __wbindgen_export_6: WebAssembly.Table;
  readonly __externref_table_dealloc: (a: number) => void;
  readonly closure1470_externref_shim: (a: number, b: number, c: any) => void;
  readonly _dyn_core__ops__function__FnMut_____Output___R_as_wasm_bindgen__closure__WasmClosure___describe__invoke__h66ce1fa6bc42e55c: (a: number, b: number) => void;
  readonly closure3251_externref_shim: (a: number, b: number, c: any) => void;
  readonly _dyn_core__ops__function__FnMut_____Output___R_as_wasm_bindgen__closure__WasmClosure___describe__invoke__h631b07710fba1866: (a: number, b: number) => void;
  readonly closure3305_externref_shim: (a: number, b: number, c: any) => void;
  readonly closure3321_externref_shim: (a: number, b: number, c: any) => void;
  readonly closure3676_externref_shim: (a: number, b: number, c: any, d: any) => void;
  readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;
/**
* Instantiates the given `module`, which can either be bytes or
* a precompiled `WebAssembly.Module`.
*
* @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
*
* @returns {InitOutput}
*/
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
* If `module_or_path` is {RequestInfo} or {URL}, makes a request and
* for everything else, calls `WebAssembly.instantiate` directly.
*
* @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
*
* @returns {Promise<InitOutput>}
*/
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;

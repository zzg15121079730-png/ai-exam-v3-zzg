
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Waybill
 * 
 */
export type Waybill = $Result.DefaultSelection<Prisma.$WaybillPayload>
/**
 * Model MappingRule
 * 
 */
export type MappingRule = $Result.DefaultSelection<Prisma.$MappingRulePayload>
/**
 * Model WaybillSnapshot
 * 
 */
export type WaybillSnapshot = $Result.DefaultSelection<Prisma.$WaybillSnapshotPayload>
/**
 * Model ScanRecord
 * 
 */
export type ScanRecord = $Result.DefaultSelection<Prisma.$ScanRecordPayload>
/**
 * Model QcRule
 * 
 */
export type QcRule = $Result.DefaultSelection<Prisma.$QcRulePayload>
/**
 * Model ExceptionTicket
 * 
 */
export type ExceptionTicket = $Result.DefaultSelection<Prisma.$ExceptionTicketPayload>
/**
 * Model ApprovalRecord
 * 
 */
export type ApprovalRecord = $Result.DefaultSelection<Prisma.$ApprovalRecordPayload>
/**
 * Model PayoutRecord
 * 
 */
export type PayoutRecord = $Result.DefaultSelection<Prisma.$PayoutRecordPayload>
/**
 * Model InventoryRecord
 * 
 */
export type InventoryRecord = $Result.DefaultSelection<Prisma.$InventoryRecordPayload>
/**
 * Model ApiSyncLog
 * 
 */
export type ApiSyncLog = $Result.DefaultSelection<Prisma.$ApiSyncLogPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Waybills
 * const waybills = await prisma.waybill.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Waybills
   * const waybills = await prisma.waybill.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.waybill`: Exposes CRUD operations for the **Waybill** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Waybills
    * const waybills = await prisma.waybill.findMany()
    * ```
    */
  get waybill(): Prisma.WaybillDelegate<ExtArgs>;

  /**
   * `prisma.mappingRule`: Exposes CRUD operations for the **MappingRule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MappingRules
    * const mappingRules = await prisma.mappingRule.findMany()
    * ```
    */
  get mappingRule(): Prisma.MappingRuleDelegate<ExtArgs>;

  /**
   * `prisma.waybillSnapshot`: Exposes CRUD operations for the **WaybillSnapshot** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WaybillSnapshots
    * const waybillSnapshots = await prisma.waybillSnapshot.findMany()
    * ```
    */
  get waybillSnapshot(): Prisma.WaybillSnapshotDelegate<ExtArgs>;

  /**
   * `prisma.scanRecord`: Exposes CRUD operations for the **ScanRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ScanRecords
    * const scanRecords = await prisma.scanRecord.findMany()
    * ```
    */
  get scanRecord(): Prisma.ScanRecordDelegate<ExtArgs>;

  /**
   * `prisma.qcRule`: Exposes CRUD operations for the **QcRule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more QcRules
    * const qcRules = await prisma.qcRule.findMany()
    * ```
    */
  get qcRule(): Prisma.QcRuleDelegate<ExtArgs>;

  /**
   * `prisma.exceptionTicket`: Exposes CRUD operations for the **ExceptionTicket** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ExceptionTickets
    * const exceptionTickets = await prisma.exceptionTicket.findMany()
    * ```
    */
  get exceptionTicket(): Prisma.ExceptionTicketDelegate<ExtArgs>;

  /**
   * `prisma.approvalRecord`: Exposes CRUD operations for the **ApprovalRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ApprovalRecords
    * const approvalRecords = await prisma.approvalRecord.findMany()
    * ```
    */
  get approvalRecord(): Prisma.ApprovalRecordDelegate<ExtArgs>;

  /**
   * `prisma.payoutRecord`: Exposes CRUD operations for the **PayoutRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PayoutRecords
    * const payoutRecords = await prisma.payoutRecord.findMany()
    * ```
    */
  get payoutRecord(): Prisma.PayoutRecordDelegate<ExtArgs>;

  /**
   * `prisma.inventoryRecord`: Exposes CRUD operations for the **InventoryRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InventoryRecords
    * const inventoryRecords = await prisma.inventoryRecord.findMany()
    * ```
    */
  get inventoryRecord(): Prisma.InventoryRecordDelegate<ExtArgs>;

  /**
   * `prisma.apiSyncLog`: Exposes CRUD operations for the **ApiSyncLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ApiSyncLogs
    * const apiSyncLogs = await prisma.apiSyncLog.findMany()
    * ```
    */
  get apiSyncLog(): Prisma.ApiSyncLogDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Waybill: 'Waybill',
    MappingRule: 'MappingRule',
    WaybillSnapshot: 'WaybillSnapshot',
    ScanRecord: 'ScanRecord',
    QcRule: 'QcRule',
    ExceptionTicket: 'ExceptionTicket',
    ApprovalRecord: 'ApprovalRecord',
    PayoutRecord: 'PayoutRecord',
    InventoryRecord: 'InventoryRecord',
    ApiSyncLog: 'ApiSyncLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "waybill" | "mappingRule" | "waybillSnapshot" | "scanRecord" | "qcRule" | "exceptionTicket" | "approvalRecord" | "payoutRecord" | "inventoryRecord" | "apiSyncLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Waybill: {
        payload: Prisma.$WaybillPayload<ExtArgs>
        fields: Prisma.WaybillFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WaybillFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WaybillFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload>
          }
          findFirst: {
            args: Prisma.WaybillFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WaybillFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload>
          }
          findMany: {
            args: Prisma.WaybillFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload>[]
          }
          create: {
            args: Prisma.WaybillCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload>
          }
          createMany: {
            args: Prisma.WaybillCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WaybillCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload>[]
          }
          delete: {
            args: Prisma.WaybillDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload>
          }
          update: {
            args: Prisma.WaybillUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload>
          }
          deleteMany: {
            args: Prisma.WaybillDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WaybillUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WaybillUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillPayload>
          }
          aggregate: {
            args: Prisma.WaybillAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWaybill>
          }
          groupBy: {
            args: Prisma.WaybillGroupByArgs<ExtArgs>
            result: $Utils.Optional<WaybillGroupByOutputType>[]
          }
          count: {
            args: Prisma.WaybillCountArgs<ExtArgs>
            result: $Utils.Optional<WaybillCountAggregateOutputType> | number
          }
        }
      }
      MappingRule: {
        payload: Prisma.$MappingRulePayload<ExtArgs>
        fields: Prisma.MappingRuleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MappingRuleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MappingRuleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload>
          }
          findFirst: {
            args: Prisma.MappingRuleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MappingRuleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload>
          }
          findMany: {
            args: Prisma.MappingRuleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload>[]
          }
          create: {
            args: Prisma.MappingRuleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload>
          }
          createMany: {
            args: Prisma.MappingRuleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MappingRuleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload>[]
          }
          delete: {
            args: Prisma.MappingRuleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload>
          }
          update: {
            args: Prisma.MappingRuleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload>
          }
          deleteMany: {
            args: Prisma.MappingRuleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MappingRuleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MappingRuleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MappingRulePayload>
          }
          aggregate: {
            args: Prisma.MappingRuleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMappingRule>
          }
          groupBy: {
            args: Prisma.MappingRuleGroupByArgs<ExtArgs>
            result: $Utils.Optional<MappingRuleGroupByOutputType>[]
          }
          count: {
            args: Prisma.MappingRuleCountArgs<ExtArgs>
            result: $Utils.Optional<MappingRuleCountAggregateOutputType> | number
          }
        }
      }
      WaybillSnapshot: {
        payload: Prisma.$WaybillSnapshotPayload<ExtArgs>
        fields: Prisma.WaybillSnapshotFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WaybillSnapshotFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WaybillSnapshotFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload>
          }
          findFirst: {
            args: Prisma.WaybillSnapshotFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WaybillSnapshotFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload>
          }
          findMany: {
            args: Prisma.WaybillSnapshotFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload>[]
          }
          create: {
            args: Prisma.WaybillSnapshotCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload>
          }
          createMany: {
            args: Prisma.WaybillSnapshotCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WaybillSnapshotCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload>[]
          }
          delete: {
            args: Prisma.WaybillSnapshotDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload>
          }
          update: {
            args: Prisma.WaybillSnapshotUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload>
          }
          deleteMany: {
            args: Prisma.WaybillSnapshotDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WaybillSnapshotUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.WaybillSnapshotUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaybillSnapshotPayload>
          }
          aggregate: {
            args: Prisma.WaybillSnapshotAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWaybillSnapshot>
          }
          groupBy: {
            args: Prisma.WaybillSnapshotGroupByArgs<ExtArgs>
            result: $Utils.Optional<WaybillSnapshotGroupByOutputType>[]
          }
          count: {
            args: Prisma.WaybillSnapshotCountArgs<ExtArgs>
            result: $Utils.Optional<WaybillSnapshotCountAggregateOutputType> | number
          }
        }
      }
      ScanRecord: {
        payload: Prisma.$ScanRecordPayload<ExtArgs>
        fields: Prisma.ScanRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ScanRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ScanRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload>
          }
          findFirst: {
            args: Prisma.ScanRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ScanRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload>
          }
          findMany: {
            args: Prisma.ScanRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload>[]
          }
          create: {
            args: Prisma.ScanRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload>
          }
          createMany: {
            args: Prisma.ScanRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ScanRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload>[]
          }
          delete: {
            args: Prisma.ScanRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload>
          }
          update: {
            args: Prisma.ScanRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload>
          }
          deleteMany: {
            args: Prisma.ScanRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ScanRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ScanRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ScanRecordPayload>
          }
          aggregate: {
            args: Prisma.ScanRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateScanRecord>
          }
          groupBy: {
            args: Prisma.ScanRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<ScanRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.ScanRecordCountArgs<ExtArgs>
            result: $Utils.Optional<ScanRecordCountAggregateOutputType> | number
          }
        }
      }
      QcRule: {
        payload: Prisma.$QcRulePayload<ExtArgs>
        fields: Prisma.QcRuleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.QcRuleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.QcRuleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload>
          }
          findFirst: {
            args: Prisma.QcRuleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.QcRuleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload>
          }
          findMany: {
            args: Prisma.QcRuleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload>[]
          }
          create: {
            args: Prisma.QcRuleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload>
          }
          createMany: {
            args: Prisma.QcRuleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.QcRuleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload>[]
          }
          delete: {
            args: Prisma.QcRuleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload>
          }
          update: {
            args: Prisma.QcRuleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload>
          }
          deleteMany: {
            args: Prisma.QcRuleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.QcRuleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.QcRuleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QcRulePayload>
          }
          aggregate: {
            args: Prisma.QcRuleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateQcRule>
          }
          groupBy: {
            args: Prisma.QcRuleGroupByArgs<ExtArgs>
            result: $Utils.Optional<QcRuleGroupByOutputType>[]
          }
          count: {
            args: Prisma.QcRuleCountArgs<ExtArgs>
            result: $Utils.Optional<QcRuleCountAggregateOutputType> | number
          }
        }
      }
      ExceptionTicket: {
        payload: Prisma.$ExceptionTicketPayload<ExtArgs>
        fields: Prisma.ExceptionTicketFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExceptionTicketFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExceptionTicketFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload>
          }
          findFirst: {
            args: Prisma.ExceptionTicketFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExceptionTicketFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload>
          }
          findMany: {
            args: Prisma.ExceptionTicketFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload>[]
          }
          create: {
            args: Prisma.ExceptionTicketCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload>
          }
          createMany: {
            args: Prisma.ExceptionTicketCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExceptionTicketCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload>[]
          }
          delete: {
            args: Prisma.ExceptionTicketDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload>
          }
          update: {
            args: Prisma.ExceptionTicketUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload>
          }
          deleteMany: {
            args: Prisma.ExceptionTicketDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExceptionTicketUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ExceptionTicketUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExceptionTicketPayload>
          }
          aggregate: {
            args: Prisma.ExceptionTicketAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExceptionTicket>
          }
          groupBy: {
            args: Prisma.ExceptionTicketGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExceptionTicketGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExceptionTicketCountArgs<ExtArgs>
            result: $Utils.Optional<ExceptionTicketCountAggregateOutputType> | number
          }
        }
      }
      ApprovalRecord: {
        payload: Prisma.$ApprovalRecordPayload<ExtArgs>
        fields: Prisma.ApprovalRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApprovalRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApprovalRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload>
          }
          findFirst: {
            args: Prisma.ApprovalRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApprovalRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload>
          }
          findMany: {
            args: Prisma.ApprovalRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload>[]
          }
          create: {
            args: Prisma.ApprovalRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload>
          }
          createMany: {
            args: Prisma.ApprovalRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApprovalRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload>[]
          }
          delete: {
            args: Prisma.ApprovalRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload>
          }
          update: {
            args: Prisma.ApprovalRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload>
          }
          deleteMany: {
            args: Prisma.ApprovalRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApprovalRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ApprovalRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApprovalRecordPayload>
          }
          aggregate: {
            args: Prisma.ApprovalRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApprovalRecord>
          }
          groupBy: {
            args: Prisma.ApprovalRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApprovalRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApprovalRecordCountArgs<ExtArgs>
            result: $Utils.Optional<ApprovalRecordCountAggregateOutputType> | number
          }
        }
      }
      PayoutRecord: {
        payload: Prisma.$PayoutRecordPayload<ExtArgs>
        fields: Prisma.PayoutRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PayoutRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PayoutRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          findFirst: {
            args: Prisma.PayoutRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PayoutRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          findMany: {
            args: Prisma.PayoutRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>[]
          }
          create: {
            args: Prisma.PayoutRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          createMany: {
            args: Prisma.PayoutRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PayoutRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>[]
          }
          delete: {
            args: Prisma.PayoutRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          update: {
            args: Prisma.PayoutRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          deleteMany: {
            args: Prisma.PayoutRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PayoutRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PayoutRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PayoutRecordPayload>
          }
          aggregate: {
            args: Prisma.PayoutRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePayoutRecord>
          }
          groupBy: {
            args: Prisma.PayoutRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<PayoutRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.PayoutRecordCountArgs<ExtArgs>
            result: $Utils.Optional<PayoutRecordCountAggregateOutputType> | number
          }
        }
      }
      InventoryRecord: {
        payload: Prisma.$InventoryRecordPayload<ExtArgs>
        fields: Prisma.InventoryRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InventoryRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InventoryRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload>
          }
          findFirst: {
            args: Prisma.InventoryRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InventoryRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload>
          }
          findMany: {
            args: Prisma.InventoryRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload>[]
          }
          create: {
            args: Prisma.InventoryRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload>
          }
          createMany: {
            args: Prisma.InventoryRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InventoryRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload>[]
          }
          delete: {
            args: Prisma.InventoryRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload>
          }
          update: {
            args: Prisma.InventoryRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload>
          }
          deleteMany: {
            args: Prisma.InventoryRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InventoryRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.InventoryRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryRecordPayload>
          }
          aggregate: {
            args: Prisma.InventoryRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInventoryRecord>
          }
          groupBy: {
            args: Prisma.InventoryRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<InventoryRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.InventoryRecordCountArgs<ExtArgs>
            result: $Utils.Optional<InventoryRecordCountAggregateOutputType> | number
          }
        }
      }
      ApiSyncLog: {
        payload: Prisma.$ApiSyncLogPayload<ExtArgs>
        fields: Prisma.ApiSyncLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ApiSyncLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ApiSyncLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload>
          }
          findFirst: {
            args: Prisma.ApiSyncLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ApiSyncLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload>
          }
          findMany: {
            args: Prisma.ApiSyncLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload>[]
          }
          create: {
            args: Prisma.ApiSyncLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload>
          }
          createMany: {
            args: Prisma.ApiSyncLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ApiSyncLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload>[]
          }
          delete: {
            args: Prisma.ApiSyncLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload>
          }
          update: {
            args: Prisma.ApiSyncLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload>
          }
          deleteMany: {
            args: Prisma.ApiSyncLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ApiSyncLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ApiSyncLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ApiSyncLogPayload>
          }
          aggregate: {
            args: Prisma.ApiSyncLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApiSyncLog>
          }
          groupBy: {
            args: Prisma.ApiSyncLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApiSyncLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.ApiSyncLogCountArgs<ExtArgs>
            result: $Utils.Optional<ApiSyncLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type WaybillSnapshotCountOutputType
   */

  export type WaybillSnapshotCountOutputType = {
    tickets: number
    scanRecords: number
  }

  export type WaybillSnapshotCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tickets?: boolean | WaybillSnapshotCountOutputTypeCountTicketsArgs
    scanRecords?: boolean | WaybillSnapshotCountOutputTypeCountScanRecordsArgs
  }

  // Custom InputTypes
  /**
   * WaybillSnapshotCountOutputType without action
   */
  export type WaybillSnapshotCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshotCountOutputType
     */
    select?: WaybillSnapshotCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WaybillSnapshotCountOutputType without action
   */
  export type WaybillSnapshotCountOutputTypeCountTicketsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExceptionTicketWhereInput
  }

  /**
   * WaybillSnapshotCountOutputType without action
   */
  export type WaybillSnapshotCountOutputTypeCountScanRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScanRecordWhereInput
  }


  /**
   * Count Type QcRuleCountOutputType
   */

  export type QcRuleCountOutputType = {
    scanRecords: number
  }

  export type QcRuleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scanRecords?: boolean | QcRuleCountOutputTypeCountScanRecordsArgs
  }

  // Custom InputTypes
  /**
   * QcRuleCountOutputType without action
   */
  export type QcRuleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRuleCountOutputType
     */
    select?: QcRuleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * QcRuleCountOutputType without action
   */
  export type QcRuleCountOutputTypeCountScanRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScanRecordWhereInput
  }


  /**
   * Count Type ExceptionTicketCountOutputType
   */

  export type ExceptionTicketCountOutputType = {
    scanRecords: number
    approvals: number
    payouts: number
    inventoryLogs: number
  }

  export type ExceptionTicketCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scanRecords?: boolean | ExceptionTicketCountOutputTypeCountScanRecordsArgs
    approvals?: boolean | ExceptionTicketCountOutputTypeCountApprovalsArgs
    payouts?: boolean | ExceptionTicketCountOutputTypeCountPayoutsArgs
    inventoryLogs?: boolean | ExceptionTicketCountOutputTypeCountInventoryLogsArgs
  }

  // Custom InputTypes
  /**
   * ExceptionTicketCountOutputType without action
   */
  export type ExceptionTicketCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicketCountOutputType
     */
    select?: ExceptionTicketCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ExceptionTicketCountOutputType without action
   */
  export type ExceptionTicketCountOutputTypeCountScanRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScanRecordWhereInput
  }

  /**
   * ExceptionTicketCountOutputType without action
   */
  export type ExceptionTicketCountOutputTypeCountApprovalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApprovalRecordWhereInput
  }

  /**
   * ExceptionTicketCountOutputType without action
   */
  export type ExceptionTicketCountOutputTypeCountPayoutsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PayoutRecordWhereInput
  }

  /**
   * ExceptionTicketCountOutputType without action
   */
  export type ExceptionTicketCountOutputTypeCountInventoryLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryRecordWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Waybill
   */

  export type AggregateWaybill = {
    _count: WaybillCountAggregateOutputType | null
    _avg: WaybillAvgAggregateOutputType | null
    _sum: WaybillSumAggregateOutputType | null
    _min: WaybillMinAggregateOutputType | null
    _max: WaybillMaxAggregateOutputType | null
  }

  export type WaybillAvgAggregateOutputType = {
    quantity: number | null
  }

  export type WaybillSumAggregateOutputType = {
    quantity: number | null
  }

  export type WaybillMinAggregateOutputType = {
    id: string | null
    externalCode: string | null
    receiverStore: string | null
    receiverName: string | null
    receiverPhone: string | null
    receiverAddress: string | null
    skuCode: string | null
    skuName: string | null
    quantity: number | null
    skuSpec: string | null
    remark: string | null
    batchId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WaybillMaxAggregateOutputType = {
    id: string | null
    externalCode: string | null
    receiverStore: string | null
    receiverName: string | null
    receiverPhone: string | null
    receiverAddress: string | null
    skuCode: string | null
    skuName: string | null
    quantity: number | null
    skuSpec: string | null
    remark: string | null
    batchId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WaybillCountAggregateOutputType = {
    id: number
    externalCode: number
    receiverStore: number
    receiverName: number
    receiverPhone: number
    receiverAddress: number
    skuCode: number
    skuName: number
    quantity: number
    skuSpec: number
    remark: number
    batchId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WaybillAvgAggregateInputType = {
    quantity?: true
  }

  export type WaybillSumAggregateInputType = {
    quantity?: true
  }

  export type WaybillMinAggregateInputType = {
    id?: true
    externalCode?: true
    receiverStore?: true
    receiverName?: true
    receiverPhone?: true
    receiverAddress?: true
    skuCode?: true
    skuName?: true
    quantity?: true
    skuSpec?: true
    remark?: true
    batchId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WaybillMaxAggregateInputType = {
    id?: true
    externalCode?: true
    receiverStore?: true
    receiverName?: true
    receiverPhone?: true
    receiverAddress?: true
    skuCode?: true
    skuName?: true
    quantity?: true
    skuSpec?: true
    remark?: true
    batchId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WaybillCountAggregateInputType = {
    id?: true
    externalCode?: true
    receiverStore?: true
    receiverName?: true
    receiverPhone?: true
    receiverAddress?: true
    skuCode?: true
    skuName?: true
    quantity?: true
    skuSpec?: true
    remark?: true
    batchId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WaybillAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Waybill to aggregate.
     */
    where?: WaybillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Waybills to fetch.
     */
    orderBy?: WaybillOrderByWithRelationInput | WaybillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WaybillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Waybills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Waybills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Waybills
    **/
    _count?: true | WaybillCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WaybillAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WaybillSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WaybillMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WaybillMaxAggregateInputType
  }

  export type GetWaybillAggregateType<T extends WaybillAggregateArgs> = {
        [P in keyof T & keyof AggregateWaybill]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWaybill[P]>
      : GetScalarType<T[P], AggregateWaybill[P]>
  }




  export type WaybillGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaybillWhereInput
    orderBy?: WaybillOrderByWithAggregationInput | WaybillOrderByWithAggregationInput[]
    by: WaybillScalarFieldEnum[] | WaybillScalarFieldEnum
    having?: WaybillScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WaybillCountAggregateInputType | true
    _avg?: WaybillAvgAggregateInputType
    _sum?: WaybillSumAggregateInputType
    _min?: WaybillMinAggregateInputType
    _max?: WaybillMaxAggregateInputType
  }

  export type WaybillGroupByOutputType = {
    id: string
    externalCode: string | null
    receiverStore: string | null
    receiverName: string | null
    receiverPhone: string | null
    receiverAddress: string | null
    skuCode: string | null
    skuName: string | null
    quantity: number | null
    skuSpec: string | null
    remark: string | null
    batchId: string
    createdAt: Date
    updatedAt: Date
    _count: WaybillCountAggregateOutputType | null
    _avg: WaybillAvgAggregateOutputType | null
    _sum: WaybillSumAggregateOutputType | null
    _min: WaybillMinAggregateOutputType | null
    _max: WaybillMaxAggregateOutputType | null
  }

  type GetWaybillGroupByPayload<T extends WaybillGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WaybillGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WaybillGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WaybillGroupByOutputType[P]>
            : GetScalarType<T[P], WaybillGroupByOutputType[P]>
        }
      >
    >


  export type WaybillSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalCode?: boolean
    receiverStore?: boolean
    receiverName?: boolean
    receiverPhone?: boolean
    receiverAddress?: boolean
    skuCode?: boolean
    skuName?: boolean
    quantity?: boolean
    skuSpec?: boolean
    remark?: boolean
    batchId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["waybill"]>

  export type WaybillSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalCode?: boolean
    receiverStore?: boolean
    receiverName?: boolean
    receiverPhone?: boolean
    receiverAddress?: boolean
    skuCode?: boolean
    skuName?: boolean
    quantity?: boolean
    skuSpec?: boolean
    remark?: boolean
    batchId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["waybill"]>

  export type WaybillSelectScalar = {
    id?: boolean
    externalCode?: boolean
    receiverStore?: boolean
    receiverName?: boolean
    receiverPhone?: boolean
    receiverAddress?: boolean
    skuCode?: boolean
    skuName?: boolean
    quantity?: boolean
    skuSpec?: boolean
    remark?: boolean
    batchId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $WaybillPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Waybill"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      externalCode: string | null
      receiverStore: string | null
      receiverName: string | null
      receiverPhone: string | null
      receiverAddress: string | null
      skuCode: string | null
      skuName: string | null
      quantity: number | null
      skuSpec: string | null
      remark: string | null
      batchId: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["waybill"]>
    composites: {}
  }

  type WaybillGetPayload<S extends boolean | null | undefined | WaybillDefaultArgs> = $Result.GetResult<Prisma.$WaybillPayload, S>

  type WaybillCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<WaybillFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: WaybillCountAggregateInputType | true
    }

  export interface WaybillDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Waybill'], meta: { name: 'Waybill' } }
    /**
     * Find zero or one Waybill that matches the filter.
     * @param {WaybillFindUniqueArgs} args - Arguments to find a Waybill
     * @example
     * // Get one Waybill
     * const waybill = await prisma.waybill.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WaybillFindUniqueArgs>(args: SelectSubset<T, WaybillFindUniqueArgs<ExtArgs>>): Prisma__WaybillClient<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Waybill that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {WaybillFindUniqueOrThrowArgs} args - Arguments to find a Waybill
     * @example
     * // Get one Waybill
     * const waybill = await prisma.waybill.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WaybillFindUniqueOrThrowArgs>(args: SelectSubset<T, WaybillFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WaybillClient<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Waybill that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillFindFirstArgs} args - Arguments to find a Waybill
     * @example
     * // Get one Waybill
     * const waybill = await prisma.waybill.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WaybillFindFirstArgs>(args?: SelectSubset<T, WaybillFindFirstArgs<ExtArgs>>): Prisma__WaybillClient<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Waybill that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillFindFirstOrThrowArgs} args - Arguments to find a Waybill
     * @example
     * // Get one Waybill
     * const waybill = await prisma.waybill.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WaybillFindFirstOrThrowArgs>(args?: SelectSubset<T, WaybillFindFirstOrThrowArgs<ExtArgs>>): Prisma__WaybillClient<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Waybills that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Waybills
     * const waybills = await prisma.waybill.findMany()
     * 
     * // Get first 10 Waybills
     * const waybills = await prisma.waybill.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const waybillWithIdOnly = await prisma.waybill.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WaybillFindManyArgs>(args?: SelectSubset<T, WaybillFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Waybill.
     * @param {WaybillCreateArgs} args - Arguments to create a Waybill.
     * @example
     * // Create one Waybill
     * const Waybill = await prisma.waybill.create({
     *   data: {
     *     // ... data to create a Waybill
     *   }
     * })
     * 
     */
    create<T extends WaybillCreateArgs>(args: SelectSubset<T, WaybillCreateArgs<ExtArgs>>): Prisma__WaybillClient<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Waybills.
     * @param {WaybillCreateManyArgs} args - Arguments to create many Waybills.
     * @example
     * // Create many Waybills
     * const waybill = await prisma.waybill.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WaybillCreateManyArgs>(args?: SelectSubset<T, WaybillCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Waybills and returns the data saved in the database.
     * @param {WaybillCreateManyAndReturnArgs} args - Arguments to create many Waybills.
     * @example
     * // Create many Waybills
     * const waybill = await prisma.waybill.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Waybills and only return the `id`
     * const waybillWithIdOnly = await prisma.waybill.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WaybillCreateManyAndReturnArgs>(args?: SelectSubset<T, WaybillCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Waybill.
     * @param {WaybillDeleteArgs} args - Arguments to delete one Waybill.
     * @example
     * // Delete one Waybill
     * const Waybill = await prisma.waybill.delete({
     *   where: {
     *     // ... filter to delete one Waybill
     *   }
     * })
     * 
     */
    delete<T extends WaybillDeleteArgs>(args: SelectSubset<T, WaybillDeleteArgs<ExtArgs>>): Prisma__WaybillClient<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Waybill.
     * @param {WaybillUpdateArgs} args - Arguments to update one Waybill.
     * @example
     * // Update one Waybill
     * const waybill = await prisma.waybill.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WaybillUpdateArgs>(args: SelectSubset<T, WaybillUpdateArgs<ExtArgs>>): Prisma__WaybillClient<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Waybills.
     * @param {WaybillDeleteManyArgs} args - Arguments to filter Waybills to delete.
     * @example
     * // Delete a few Waybills
     * const { count } = await prisma.waybill.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WaybillDeleteManyArgs>(args?: SelectSubset<T, WaybillDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Waybills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Waybills
     * const waybill = await prisma.waybill.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WaybillUpdateManyArgs>(args: SelectSubset<T, WaybillUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Waybill.
     * @param {WaybillUpsertArgs} args - Arguments to update or create a Waybill.
     * @example
     * // Update or create a Waybill
     * const waybill = await prisma.waybill.upsert({
     *   create: {
     *     // ... data to create a Waybill
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Waybill we want to update
     *   }
     * })
     */
    upsert<T extends WaybillUpsertArgs>(args: SelectSubset<T, WaybillUpsertArgs<ExtArgs>>): Prisma__WaybillClient<$Result.GetResult<Prisma.$WaybillPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Waybills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillCountArgs} args - Arguments to filter Waybills to count.
     * @example
     * // Count the number of Waybills
     * const count = await prisma.waybill.count({
     *   where: {
     *     // ... the filter for the Waybills we want to count
     *   }
     * })
    **/
    count<T extends WaybillCountArgs>(
      args?: Subset<T, WaybillCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WaybillCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Waybill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WaybillAggregateArgs>(args: Subset<T, WaybillAggregateArgs>): Prisma.PrismaPromise<GetWaybillAggregateType<T>>

    /**
     * Group by Waybill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WaybillGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WaybillGroupByArgs['orderBy'] }
        : { orderBy?: WaybillGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WaybillGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaybillGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Waybill model
   */
  readonly fields: WaybillFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Waybill.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WaybillClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Waybill model
   */ 
  interface WaybillFieldRefs {
    readonly id: FieldRef<"Waybill", 'String'>
    readonly externalCode: FieldRef<"Waybill", 'String'>
    readonly receiverStore: FieldRef<"Waybill", 'String'>
    readonly receiverName: FieldRef<"Waybill", 'String'>
    readonly receiverPhone: FieldRef<"Waybill", 'String'>
    readonly receiverAddress: FieldRef<"Waybill", 'String'>
    readonly skuCode: FieldRef<"Waybill", 'String'>
    readonly skuName: FieldRef<"Waybill", 'String'>
    readonly quantity: FieldRef<"Waybill", 'Int'>
    readonly skuSpec: FieldRef<"Waybill", 'String'>
    readonly remark: FieldRef<"Waybill", 'String'>
    readonly batchId: FieldRef<"Waybill", 'String'>
    readonly createdAt: FieldRef<"Waybill", 'DateTime'>
    readonly updatedAt: FieldRef<"Waybill", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Waybill findUnique
   */
  export type WaybillFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
    /**
     * Filter, which Waybill to fetch.
     */
    where: WaybillWhereUniqueInput
  }

  /**
   * Waybill findUniqueOrThrow
   */
  export type WaybillFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
    /**
     * Filter, which Waybill to fetch.
     */
    where: WaybillWhereUniqueInput
  }

  /**
   * Waybill findFirst
   */
  export type WaybillFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
    /**
     * Filter, which Waybill to fetch.
     */
    where?: WaybillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Waybills to fetch.
     */
    orderBy?: WaybillOrderByWithRelationInput | WaybillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Waybills.
     */
    cursor?: WaybillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Waybills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Waybills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Waybills.
     */
    distinct?: WaybillScalarFieldEnum | WaybillScalarFieldEnum[]
  }

  /**
   * Waybill findFirstOrThrow
   */
  export type WaybillFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
    /**
     * Filter, which Waybill to fetch.
     */
    where?: WaybillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Waybills to fetch.
     */
    orderBy?: WaybillOrderByWithRelationInput | WaybillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Waybills.
     */
    cursor?: WaybillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Waybills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Waybills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Waybills.
     */
    distinct?: WaybillScalarFieldEnum | WaybillScalarFieldEnum[]
  }

  /**
   * Waybill findMany
   */
  export type WaybillFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
    /**
     * Filter, which Waybills to fetch.
     */
    where?: WaybillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Waybills to fetch.
     */
    orderBy?: WaybillOrderByWithRelationInput | WaybillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Waybills.
     */
    cursor?: WaybillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Waybills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Waybills.
     */
    skip?: number
    distinct?: WaybillScalarFieldEnum | WaybillScalarFieldEnum[]
  }

  /**
   * Waybill create
   */
  export type WaybillCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
    /**
     * The data needed to create a Waybill.
     */
    data: XOR<WaybillCreateInput, WaybillUncheckedCreateInput>
  }

  /**
   * Waybill createMany
   */
  export type WaybillCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Waybills.
     */
    data: WaybillCreateManyInput | WaybillCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Waybill createManyAndReturn
   */
  export type WaybillCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Waybills.
     */
    data: WaybillCreateManyInput | WaybillCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Waybill update
   */
  export type WaybillUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
    /**
     * The data needed to update a Waybill.
     */
    data: XOR<WaybillUpdateInput, WaybillUncheckedUpdateInput>
    /**
     * Choose, which Waybill to update.
     */
    where: WaybillWhereUniqueInput
  }

  /**
   * Waybill updateMany
   */
  export type WaybillUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Waybills.
     */
    data: XOR<WaybillUpdateManyMutationInput, WaybillUncheckedUpdateManyInput>
    /**
     * Filter which Waybills to update
     */
    where?: WaybillWhereInput
  }

  /**
   * Waybill upsert
   */
  export type WaybillUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
    /**
     * The filter to search for the Waybill to update in case it exists.
     */
    where: WaybillWhereUniqueInput
    /**
     * In case the Waybill found by the `where` argument doesn't exist, create a new Waybill with this data.
     */
    create: XOR<WaybillCreateInput, WaybillUncheckedCreateInput>
    /**
     * In case the Waybill was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WaybillUpdateInput, WaybillUncheckedUpdateInput>
  }

  /**
   * Waybill delete
   */
  export type WaybillDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
    /**
     * Filter which Waybill to delete.
     */
    where: WaybillWhereUniqueInput
  }

  /**
   * Waybill deleteMany
   */
  export type WaybillDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Waybills to delete
     */
    where?: WaybillWhereInput
  }

  /**
   * Waybill without action
   */
  export type WaybillDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Waybill
     */
    select?: WaybillSelect<ExtArgs> | null
  }


  /**
   * Model MappingRule
   */

  export type AggregateMappingRule = {
    _count: MappingRuleCountAggregateOutputType | null
    _min: MappingRuleMinAggregateOutputType | null
    _max: MappingRuleMaxAggregateOutputType | null
  }

  export type MappingRuleMinAggregateOutputType = {
    id: string | null
    fingerprint: string | null
    mappings: string | null
    templateName: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MappingRuleMaxAggregateOutputType = {
    id: string | null
    fingerprint: string | null
    mappings: string | null
    templateName: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MappingRuleCountAggregateOutputType = {
    id: number
    fingerprint: number
    mappings: number
    templateName: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MappingRuleMinAggregateInputType = {
    id?: true
    fingerprint?: true
    mappings?: true
    templateName?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MappingRuleMaxAggregateInputType = {
    id?: true
    fingerprint?: true
    mappings?: true
    templateName?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MappingRuleCountAggregateInputType = {
    id?: true
    fingerprint?: true
    mappings?: true
    templateName?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MappingRuleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MappingRule to aggregate.
     */
    where?: MappingRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MappingRules to fetch.
     */
    orderBy?: MappingRuleOrderByWithRelationInput | MappingRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MappingRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MappingRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MappingRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MappingRules
    **/
    _count?: true | MappingRuleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MappingRuleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MappingRuleMaxAggregateInputType
  }

  export type GetMappingRuleAggregateType<T extends MappingRuleAggregateArgs> = {
        [P in keyof T & keyof AggregateMappingRule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMappingRule[P]>
      : GetScalarType<T[P], AggregateMappingRule[P]>
  }




  export type MappingRuleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MappingRuleWhereInput
    orderBy?: MappingRuleOrderByWithAggregationInput | MappingRuleOrderByWithAggregationInput[]
    by: MappingRuleScalarFieldEnum[] | MappingRuleScalarFieldEnum
    having?: MappingRuleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MappingRuleCountAggregateInputType | true
    _min?: MappingRuleMinAggregateInputType
    _max?: MappingRuleMaxAggregateInputType
  }

  export type MappingRuleGroupByOutputType = {
    id: string
    fingerprint: string
    mappings: string
    templateName: string | null
    createdAt: Date
    updatedAt: Date
    _count: MappingRuleCountAggregateOutputType | null
    _min: MappingRuleMinAggregateOutputType | null
    _max: MappingRuleMaxAggregateOutputType | null
  }

  type GetMappingRuleGroupByPayload<T extends MappingRuleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MappingRuleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MappingRuleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MappingRuleGroupByOutputType[P]>
            : GetScalarType<T[P], MappingRuleGroupByOutputType[P]>
        }
      >
    >


  export type MappingRuleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fingerprint?: boolean
    mappings?: boolean
    templateName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["mappingRule"]>

  export type MappingRuleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fingerprint?: boolean
    mappings?: boolean
    templateName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["mappingRule"]>

  export type MappingRuleSelectScalar = {
    id?: boolean
    fingerprint?: boolean
    mappings?: boolean
    templateName?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $MappingRulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MappingRule"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fingerprint: string
      mappings: string
      templateName: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["mappingRule"]>
    composites: {}
  }

  type MappingRuleGetPayload<S extends boolean | null | undefined | MappingRuleDefaultArgs> = $Result.GetResult<Prisma.$MappingRulePayload, S>

  type MappingRuleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MappingRuleFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MappingRuleCountAggregateInputType | true
    }

  export interface MappingRuleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MappingRule'], meta: { name: 'MappingRule' } }
    /**
     * Find zero or one MappingRule that matches the filter.
     * @param {MappingRuleFindUniqueArgs} args - Arguments to find a MappingRule
     * @example
     * // Get one MappingRule
     * const mappingRule = await prisma.mappingRule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MappingRuleFindUniqueArgs>(args: SelectSubset<T, MappingRuleFindUniqueArgs<ExtArgs>>): Prisma__MappingRuleClient<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one MappingRule that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MappingRuleFindUniqueOrThrowArgs} args - Arguments to find a MappingRule
     * @example
     * // Get one MappingRule
     * const mappingRule = await prisma.mappingRule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MappingRuleFindUniqueOrThrowArgs>(args: SelectSubset<T, MappingRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MappingRuleClient<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first MappingRule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MappingRuleFindFirstArgs} args - Arguments to find a MappingRule
     * @example
     * // Get one MappingRule
     * const mappingRule = await prisma.mappingRule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MappingRuleFindFirstArgs>(args?: SelectSubset<T, MappingRuleFindFirstArgs<ExtArgs>>): Prisma__MappingRuleClient<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first MappingRule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MappingRuleFindFirstOrThrowArgs} args - Arguments to find a MappingRule
     * @example
     * // Get one MappingRule
     * const mappingRule = await prisma.mappingRule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MappingRuleFindFirstOrThrowArgs>(args?: SelectSubset<T, MappingRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma__MappingRuleClient<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more MappingRules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MappingRuleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MappingRules
     * const mappingRules = await prisma.mappingRule.findMany()
     * 
     * // Get first 10 MappingRules
     * const mappingRules = await prisma.mappingRule.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const mappingRuleWithIdOnly = await prisma.mappingRule.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MappingRuleFindManyArgs>(args?: SelectSubset<T, MappingRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a MappingRule.
     * @param {MappingRuleCreateArgs} args - Arguments to create a MappingRule.
     * @example
     * // Create one MappingRule
     * const MappingRule = await prisma.mappingRule.create({
     *   data: {
     *     // ... data to create a MappingRule
     *   }
     * })
     * 
     */
    create<T extends MappingRuleCreateArgs>(args: SelectSubset<T, MappingRuleCreateArgs<ExtArgs>>): Prisma__MappingRuleClient<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many MappingRules.
     * @param {MappingRuleCreateManyArgs} args - Arguments to create many MappingRules.
     * @example
     * // Create many MappingRules
     * const mappingRule = await prisma.mappingRule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MappingRuleCreateManyArgs>(args?: SelectSubset<T, MappingRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MappingRules and returns the data saved in the database.
     * @param {MappingRuleCreateManyAndReturnArgs} args - Arguments to create many MappingRules.
     * @example
     * // Create many MappingRules
     * const mappingRule = await prisma.mappingRule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MappingRules and only return the `id`
     * const mappingRuleWithIdOnly = await prisma.mappingRule.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MappingRuleCreateManyAndReturnArgs>(args?: SelectSubset<T, MappingRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a MappingRule.
     * @param {MappingRuleDeleteArgs} args - Arguments to delete one MappingRule.
     * @example
     * // Delete one MappingRule
     * const MappingRule = await prisma.mappingRule.delete({
     *   where: {
     *     // ... filter to delete one MappingRule
     *   }
     * })
     * 
     */
    delete<T extends MappingRuleDeleteArgs>(args: SelectSubset<T, MappingRuleDeleteArgs<ExtArgs>>): Prisma__MappingRuleClient<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one MappingRule.
     * @param {MappingRuleUpdateArgs} args - Arguments to update one MappingRule.
     * @example
     * // Update one MappingRule
     * const mappingRule = await prisma.mappingRule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MappingRuleUpdateArgs>(args: SelectSubset<T, MappingRuleUpdateArgs<ExtArgs>>): Prisma__MappingRuleClient<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more MappingRules.
     * @param {MappingRuleDeleteManyArgs} args - Arguments to filter MappingRules to delete.
     * @example
     * // Delete a few MappingRules
     * const { count } = await prisma.mappingRule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MappingRuleDeleteManyArgs>(args?: SelectSubset<T, MappingRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MappingRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MappingRuleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MappingRules
     * const mappingRule = await prisma.mappingRule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MappingRuleUpdateManyArgs>(args: SelectSubset<T, MappingRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one MappingRule.
     * @param {MappingRuleUpsertArgs} args - Arguments to update or create a MappingRule.
     * @example
     * // Update or create a MappingRule
     * const mappingRule = await prisma.mappingRule.upsert({
     *   create: {
     *     // ... data to create a MappingRule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MappingRule we want to update
     *   }
     * })
     */
    upsert<T extends MappingRuleUpsertArgs>(args: SelectSubset<T, MappingRuleUpsertArgs<ExtArgs>>): Prisma__MappingRuleClient<$Result.GetResult<Prisma.$MappingRulePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of MappingRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MappingRuleCountArgs} args - Arguments to filter MappingRules to count.
     * @example
     * // Count the number of MappingRules
     * const count = await prisma.mappingRule.count({
     *   where: {
     *     // ... the filter for the MappingRules we want to count
     *   }
     * })
    **/
    count<T extends MappingRuleCountArgs>(
      args?: Subset<T, MappingRuleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MappingRuleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MappingRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MappingRuleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MappingRuleAggregateArgs>(args: Subset<T, MappingRuleAggregateArgs>): Prisma.PrismaPromise<GetMappingRuleAggregateType<T>>

    /**
     * Group by MappingRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MappingRuleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MappingRuleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MappingRuleGroupByArgs['orderBy'] }
        : { orderBy?: MappingRuleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MappingRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMappingRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MappingRule model
   */
  readonly fields: MappingRuleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MappingRule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MappingRuleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MappingRule model
   */ 
  interface MappingRuleFieldRefs {
    readonly id: FieldRef<"MappingRule", 'String'>
    readonly fingerprint: FieldRef<"MappingRule", 'String'>
    readonly mappings: FieldRef<"MappingRule", 'String'>
    readonly templateName: FieldRef<"MappingRule", 'String'>
    readonly createdAt: FieldRef<"MappingRule", 'DateTime'>
    readonly updatedAt: FieldRef<"MappingRule", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MappingRule findUnique
   */
  export type MappingRuleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
    /**
     * Filter, which MappingRule to fetch.
     */
    where: MappingRuleWhereUniqueInput
  }

  /**
   * MappingRule findUniqueOrThrow
   */
  export type MappingRuleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
    /**
     * Filter, which MappingRule to fetch.
     */
    where: MappingRuleWhereUniqueInput
  }

  /**
   * MappingRule findFirst
   */
  export type MappingRuleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
    /**
     * Filter, which MappingRule to fetch.
     */
    where?: MappingRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MappingRules to fetch.
     */
    orderBy?: MappingRuleOrderByWithRelationInput | MappingRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MappingRules.
     */
    cursor?: MappingRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MappingRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MappingRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MappingRules.
     */
    distinct?: MappingRuleScalarFieldEnum | MappingRuleScalarFieldEnum[]
  }

  /**
   * MappingRule findFirstOrThrow
   */
  export type MappingRuleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
    /**
     * Filter, which MappingRule to fetch.
     */
    where?: MappingRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MappingRules to fetch.
     */
    orderBy?: MappingRuleOrderByWithRelationInput | MappingRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MappingRules.
     */
    cursor?: MappingRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MappingRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MappingRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MappingRules.
     */
    distinct?: MappingRuleScalarFieldEnum | MappingRuleScalarFieldEnum[]
  }

  /**
   * MappingRule findMany
   */
  export type MappingRuleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
    /**
     * Filter, which MappingRules to fetch.
     */
    where?: MappingRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MappingRules to fetch.
     */
    orderBy?: MappingRuleOrderByWithRelationInput | MappingRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MappingRules.
     */
    cursor?: MappingRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MappingRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MappingRules.
     */
    skip?: number
    distinct?: MappingRuleScalarFieldEnum | MappingRuleScalarFieldEnum[]
  }

  /**
   * MappingRule create
   */
  export type MappingRuleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
    /**
     * The data needed to create a MappingRule.
     */
    data: XOR<MappingRuleCreateInput, MappingRuleUncheckedCreateInput>
  }

  /**
   * MappingRule createMany
   */
  export type MappingRuleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MappingRules.
     */
    data: MappingRuleCreateManyInput | MappingRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MappingRule createManyAndReturn
   */
  export type MappingRuleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many MappingRules.
     */
    data: MappingRuleCreateManyInput | MappingRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MappingRule update
   */
  export type MappingRuleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
    /**
     * The data needed to update a MappingRule.
     */
    data: XOR<MappingRuleUpdateInput, MappingRuleUncheckedUpdateInput>
    /**
     * Choose, which MappingRule to update.
     */
    where: MappingRuleWhereUniqueInput
  }

  /**
   * MappingRule updateMany
   */
  export type MappingRuleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MappingRules.
     */
    data: XOR<MappingRuleUpdateManyMutationInput, MappingRuleUncheckedUpdateManyInput>
    /**
     * Filter which MappingRules to update
     */
    where?: MappingRuleWhereInput
  }

  /**
   * MappingRule upsert
   */
  export type MappingRuleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
    /**
     * The filter to search for the MappingRule to update in case it exists.
     */
    where: MappingRuleWhereUniqueInput
    /**
     * In case the MappingRule found by the `where` argument doesn't exist, create a new MappingRule with this data.
     */
    create: XOR<MappingRuleCreateInput, MappingRuleUncheckedCreateInput>
    /**
     * In case the MappingRule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MappingRuleUpdateInput, MappingRuleUncheckedUpdateInput>
  }

  /**
   * MappingRule delete
   */
  export type MappingRuleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
    /**
     * Filter which MappingRule to delete.
     */
    where: MappingRuleWhereUniqueInput
  }

  /**
   * MappingRule deleteMany
   */
  export type MappingRuleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MappingRules to delete
     */
    where?: MappingRuleWhereInput
  }

  /**
   * MappingRule without action
   */
  export type MappingRuleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MappingRule
     */
    select?: MappingRuleSelect<ExtArgs> | null
  }


  /**
   * Model WaybillSnapshot
   */

  export type AggregateWaybillSnapshot = {
    _count: WaybillSnapshotCountAggregateOutputType | null
    _avg: WaybillSnapshotAvgAggregateOutputType | null
    _sum: WaybillSnapshotSumAggregateOutputType | null
    _min: WaybillSnapshotMinAggregateOutputType | null
    _max: WaybillSnapshotMaxAggregateOutputType | null
  }

  export type WaybillSnapshotAvgAggregateOutputType = {
    quantity: number | null
    amount: Decimal | null
  }

  export type WaybillSnapshotSumAggregateOutputType = {
    quantity: number | null
    amount: Decimal | null
  }

  export type WaybillSnapshotMinAggregateOutputType = {
    id: string | null
    externalCode: string | null
    receiverStore: string | null
    receiverName: string | null
    receiverPhone: string | null
    receiverAddress: string | null
    skuCode: string | null
    skuName: string | null
    quantity: number | null
    amount: Decimal | null
    syncTime: Date | null
  }

  export type WaybillSnapshotMaxAggregateOutputType = {
    id: string | null
    externalCode: string | null
    receiverStore: string | null
    receiverName: string | null
    receiverPhone: string | null
    receiverAddress: string | null
    skuCode: string | null
    skuName: string | null
    quantity: number | null
    amount: Decimal | null
    syncTime: Date | null
  }

  export type WaybillSnapshotCountAggregateOutputType = {
    id: number
    externalCode: number
    receiverStore: number
    receiverName: number
    receiverPhone: number
    receiverAddress: number
    skuCode: number
    skuName: number
    quantity: number
    amount: number
    syncTime: number
    _all: number
  }


  export type WaybillSnapshotAvgAggregateInputType = {
    quantity?: true
    amount?: true
  }

  export type WaybillSnapshotSumAggregateInputType = {
    quantity?: true
    amount?: true
  }

  export type WaybillSnapshotMinAggregateInputType = {
    id?: true
    externalCode?: true
    receiverStore?: true
    receiverName?: true
    receiverPhone?: true
    receiverAddress?: true
    skuCode?: true
    skuName?: true
    quantity?: true
    amount?: true
    syncTime?: true
  }

  export type WaybillSnapshotMaxAggregateInputType = {
    id?: true
    externalCode?: true
    receiverStore?: true
    receiverName?: true
    receiverPhone?: true
    receiverAddress?: true
    skuCode?: true
    skuName?: true
    quantity?: true
    amount?: true
    syncTime?: true
  }

  export type WaybillSnapshotCountAggregateInputType = {
    id?: true
    externalCode?: true
    receiverStore?: true
    receiverName?: true
    receiverPhone?: true
    receiverAddress?: true
    skuCode?: true
    skuName?: true
    quantity?: true
    amount?: true
    syncTime?: true
    _all?: true
  }

  export type WaybillSnapshotAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaybillSnapshot to aggregate.
     */
    where?: WaybillSnapshotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaybillSnapshots to fetch.
     */
    orderBy?: WaybillSnapshotOrderByWithRelationInput | WaybillSnapshotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WaybillSnapshotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaybillSnapshots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaybillSnapshots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WaybillSnapshots
    **/
    _count?: true | WaybillSnapshotCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WaybillSnapshotAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WaybillSnapshotSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WaybillSnapshotMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WaybillSnapshotMaxAggregateInputType
  }

  export type GetWaybillSnapshotAggregateType<T extends WaybillSnapshotAggregateArgs> = {
        [P in keyof T & keyof AggregateWaybillSnapshot]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWaybillSnapshot[P]>
      : GetScalarType<T[P], AggregateWaybillSnapshot[P]>
  }




  export type WaybillSnapshotGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaybillSnapshotWhereInput
    orderBy?: WaybillSnapshotOrderByWithAggregationInput | WaybillSnapshotOrderByWithAggregationInput[]
    by: WaybillSnapshotScalarFieldEnum[] | WaybillSnapshotScalarFieldEnum
    having?: WaybillSnapshotScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WaybillSnapshotCountAggregateInputType | true
    _avg?: WaybillSnapshotAvgAggregateInputType
    _sum?: WaybillSnapshotSumAggregateInputType
    _min?: WaybillSnapshotMinAggregateInputType
    _max?: WaybillSnapshotMaxAggregateInputType
  }

  export type WaybillSnapshotGroupByOutputType = {
    id: string
    externalCode: string | null
    receiverStore: string | null
    receiverName: string | null
    receiverPhone: string | null
    receiverAddress: string | null
    skuCode: string | null
    skuName: string | null
    quantity: number | null
    amount: Decimal
    syncTime: Date
    _count: WaybillSnapshotCountAggregateOutputType | null
    _avg: WaybillSnapshotAvgAggregateOutputType | null
    _sum: WaybillSnapshotSumAggregateOutputType | null
    _min: WaybillSnapshotMinAggregateOutputType | null
    _max: WaybillSnapshotMaxAggregateOutputType | null
  }

  type GetWaybillSnapshotGroupByPayload<T extends WaybillSnapshotGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WaybillSnapshotGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WaybillSnapshotGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WaybillSnapshotGroupByOutputType[P]>
            : GetScalarType<T[P], WaybillSnapshotGroupByOutputType[P]>
        }
      >
    >


  export type WaybillSnapshotSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalCode?: boolean
    receiverStore?: boolean
    receiverName?: boolean
    receiverPhone?: boolean
    receiverAddress?: boolean
    skuCode?: boolean
    skuName?: boolean
    quantity?: boolean
    amount?: boolean
    syncTime?: boolean
    tickets?: boolean | WaybillSnapshot$ticketsArgs<ExtArgs>
    scanRecords?: boolean | WaybillSnapshot$scanRecordsArgs<ExtArgs>
    _count?: boolean | WaybillSnapshotCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waybillSnapshot"]>

  export type WaybillSnapshotSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    externalCode?: boolean
    receiverStore?: boolean
    receiverName?: boolean
    receiverPhone?: boolean
    receiverAddress?: boolean
    skuCode?: boolean
    skuName?: boolean
    quantity?: boolean
    amount?: boolean
    syncTime?: boolean
  }, ExtArgs["result"]["waybillSnapshot"]>

  export type WaybillSnapshotSelectScalar = {
    id?: boolean
    externalCode?: boolean
    receiverStore?: boolean
    receiverName?: boolean
    receiverPhone?: boolean
    receiverAddress?: boolean
    skuCode?: boolean
    skuName?: boolean
    quantity?: boolean
    amount?: boolean
    syncTime?: boolean
  }

  export type WaybillSnapshotInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tickets?: boolean | WaybillSnapshot$ticketsArgs<ExtArgs>
    scanRecords?: boolean | WaybillSnapshot$scanRecordsArgs<ExtArgs>
    _count?: boolean | WaybillSnapshotCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WaybillSnapshotIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $WaybillSnapshotPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WaybillSnapshot"
    objects: {
      tickets: Prisma.$ExceptionTicketPayload<ExtArgs>[]
      scanRecords: Prisma.$ScanRecordPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      externalCode: string | null
      receiverStore: string | null
      receiverName: string | null
      receiverPhone: string | null
      receiverAddress: string | null
      skuCode: string | null
      skuName: string | null
      quantity: number | null
      amount: Prisma.Decimal
      syncTime: Date
    }, ExtArgs["result"]["waybillSnapshot"]>
    composites: {}
  }

  type WaybillSnapshotGetPayload<S extends boolean | null | undefined | WaybillSnapshotDefaultArgs> = $Result.GetResult<Prisma.$WaybillSnapshotPayload, S>

  type WaybillSnapshotCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<WaybillSnapshotFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: WaybillSnapshotCountAggregateInputType | true
    }

  export interface WaybillSnapshotDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WaybillSnapshot'], meta: { name: 'WaybillSnapshot' } }
    /**
     * Find zero or one WaybillSnapshot that matches the filter.
     * @param {WaybillSnapshotFindUniqueArgs} args - Arguments to find a WaybillSnapshot
     * @example
     * // Get one WaybillSnapshot
     * const waybillSnapshot = await prisma.waybillSnapshot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WaybillSnapshotFindUniqueArgs>(args: SelectSubset<T, WaybillSnapshotFindUniqueArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one WaybillSnapshot that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {WaybillSnapshotFindUniqueOrThrowArgs} args - Arguments to find a WaybillSnapshot
     * @example
     * // Get one WaybillSnapshot
     * const waybillSnapshot = await prisma.waybillSnapshot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WaybillSnapshotFindUniqueOrThrowArgs>(args: SelectSubset<T, WaybillSnapshotFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first WaybillSnapshot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillSnapshotFindFirstArgs} args - Arguments to find a WaybillSnapshot
     * @example
     * // Get one WaybillSnapshot
     * const waybillSnapshot = await prisma.waybillSnapshot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WaybillSnapshotFindFirstArgs>(args?: SelectSubset<T, WaybillSnapshotFindFirstArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first WaybillSnapshot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillSnapshotFindFirstOrThrowArgs} args - Arguments to find a WaybillSnapshot
     * @example
     * // Get one WaybillSnapshot
     * const waybillSnapshot = await prisma.waybillSnapshot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WaybillSnapshotFindFirstOrThrowArgs>(args?: SelectSubset<T, WaybillSnapshotFindFirstOrThrowArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more WaybillSnapshots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillSnapshotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WaybillSnapshots
     * const waybillSnapshots = await prisma.waybillSnapshot.findMany()
     * 
     * // Get first 10 WaybillSnapshots
     * const waybillSnapshots = await prisma.waybillSnapshot.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const waybillSnapshotWithIdOnly = await prisma.waybillSnapshot.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WaybillSnapshotFindManyArgs>(args?: SelectSubset<T, WaybillSnapshotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a WaybillSnapshot.
     * @param {WaybillSnapshotCreateArgs} args - Arguments to create a WaybillSnapshot.
     * @example
     * // Create one WaybillSnapshot
     * const WaybillSnapshot = await prisma.waybillSnapshot.create({
     *   data: {
     *     // ... data to create a WaybillSnapshot
     *   }
     * })
     * 
     */
    create<T extends WaybillSnapshotCreateArgs>(args: SelectSubset<T, WaybillSnapshotCreateArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many WaybillSnapshots.
     * @param {WaybillSnapshotCreateManyArgs} args - Arguments to create many WaybillSnapshots.
     * @example
     * // Create many WaybillSnapshots
     * const waybillSnapshot = await prisma.waybillSnapshot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WaybillSnapshotCreateManyArgs>(args?: SelectSubset<T, WaybillSnapshotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WaybillSnapshots and returns the data saved in the database.
     * @param {WaybillSnapshotCreateManyAndReturnArgs} args - Arguments to create many WaybillSnapshots.
     * @example
     * // Create many WaybillSnapshots
     * const waybillSnapshot = await prisma.waybillSnapshot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WaybillSnapshots and only return the `id`
     * const waybillSnapshotWithIdOnly = await prisma.waybillSnapshot.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WaybillSnapshotCreateManyAndReturnArgs>(args?: SelectSubset<T, WaybillSnapshotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a WaybillSnapshot.
     * @param {WaybillSnapshotDeleteArgs} args - Arguments to delete one WaybillSnapshot.
     * @example
     * // Delete one WaybillSnapshot
     * const WaybillSnapshot = await prisma.waybillSnapshot.delete({
     *   where: {
     *     // ... filter to delete one WaybillSnapshot
     *   }
     * })
     * 
     */
    delete<T extends WaybillSnapshotDeleteArgs>(args: SelectSubset<T, WaybillSnapshotDeleteArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one WaybillSnapshot.
     * @param {WaybillSnapshotUpdateArgs} args - Arguments to update one WaybillSnapshot.
     * @example
     * // Update one WaybillSnapshot
     * const waybillSnapshot = await prisma.waybillSnapshot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WaybillSnapshotUpdateArgs>(args: SelectSubset<T, WaybillSnapshotUpdateArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more WaybillSnapshots.
     * @param {WaybillSnapshotDeleteManyArgs} args - Arguments to filter WaybillSnapshots to delete.
     * @example
     * // Delete a few WaybillSnapshots
     * const { count } = await prisma.waybillSnapshot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WaybillSnapshotDeleteManyArgs>(args?: SelectSubset<T, WaybillSnapshotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaybillSnapshots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillSnapshotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WaybillSnapshots
     * const waybillSnapshot = await prisma.waybillSnapshot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WaybillSnapshotUpdateManyArgs>(args: SelectSubset<T, WaybillSnapshotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one WaybillSnapshot.
     * @param {WaybillSnapshotUpsertArgs} args - Arguments to update or create a WaybillSnapshot.
     * @example
     * // Update or create a WaybillSnapshot
     * const waybillSnapshot = await prisma.waybillSnapshot.upsert({
     *   create: {
     *     // ... data to create a WaybillSnapshot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WaybillSnapshot we want to update
     *   }
     * })
     */
    upsert<T extends WaybillSnapshotUpsertArgs>(args: SelectSubset<T, WaybillSnapshotUpsertArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of WaybillSnapshots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillSnapshotCountArgs} args - Arguments to filter WaybillSnapshots to count.
     * @example
     * // Count the number of WaybillSnapshots
     * const count = await prisma.waybillSnapshot.count({
     *   where: {
     *     // ... the filter for the WaybillSnapshots we want to count
     *   }
     * })
    **/
    count<T extends WaybillSnapshotCountArgs>(
      args?: Subset<T, WaybillSnapshotCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WaybillSnapshotCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WaybillSnapshot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillSnapshotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WaybillSnapshotAggregateArgs>(args: Subset<T, WaybillSnapshotAggregateArgs>): Prisma.PrismaPromise<GetWaybillSnapshotAggregateType<T>>

    /**
     * Group by WaybillSnapshot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaybillSnapshotGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WaybillSnapshotGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WaybillSnapshotGroupByArgs['orderBy'] }
        : { orderBy?: WaybillSnapshotGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WaybillSnapshotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaybillSnapshotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WaybillSnapshot model
   */
  readonly fields: WaybillSnapshotFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WaybillSnapshot.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WaybillSnapshotClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tickets<T extends WaybillSnapshot$ticketsArgs<ExtArgs> = {}>(args?: Subset<T, WaybillSnapshot$ticketsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findMany"> | Null>
    scanRecords<T extends WaybillSnapshot$scanRecordsArgs<ExtArgs> = {}>(args?: Subset<T, WaybillSnapshot$scanRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WaybillSnapshot model
   */ 
  interface WaybillSnapshotFieldRefs {
    readonly id: FieldRef<"WaybillSnapshot", 'String'>
    readonly externalCode: FieldRef<"WaybillSnapshot", 'String'>
    readonly receiverStore: FieldRef<"WaybillSnapshot", 'String'>
    readonly receiverName: FieldRef<"WaybillSnapshot", 'String'>
    readonly receiverPhone: FieldRef<"WaybillSnapshot", 'String'>
    readonly receiverAddress: FieldRef<"WaybillSnapshot", 'String'>
    readonly skuCode: FieldRef<"WaybillSnapshot", 'String'>
    readonly skuName: FieldRef<"WaybillSnapshot", 'String'>
    readonly quantity: FieldRef<"WaybillSnapshot", 'Int'>
    readonly amount: FieldRef<"WaybillSnapshot", 'Decimal'>
    readonly syncTime: FieldRef<"WaybillSnapshot", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WaybillSnapshot findUnique
   */
  export type WaybillSnapshotFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
    /**
     * Filter, which WaybillSnapshot to fetch.
     */
    where: WaybillSnapshotWhereUniqueInput
  }

  /**
   * WaybillSnapshot findUniqueOrThrow
   */
  export type WaybillSnapshotFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
    /**
     * Filter, which WaybillSnapshot to fetch.
     */
    where: WaybillSnapshotWhereUniqueInput
  }

  /**
   * WaybillSnapshot findFirst
   */
  export type WaybillSnapshotFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
    /**
     * Filter, which WaybillSnapshot to fetch.
     */
    where?: WaybillSnapshotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaybillSnapshots to fetch.
     */
    orderBy?: WaybillSnapshotOrderByWithRelationInput | WaybillSnapshotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaybillSnapshots.
     */
    cursor?: WaybillSnapshotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaybillSnapshots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaybillSnapshots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaybillSnapshots.
     */
    distinct?: WaybillSnapshotScalarFieldEnum | WaybillSnapshotScalarFieldEnum[]
  }

  /**
   * WaybillSnapshot findFirstOrThrow
   */
  export type WaybillSnapshotFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
    /**
     * Filter, which WaybillSnapshot to fetch.
     */
    where?: WaybillSnapshotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaybillSnapshots to fetch.
     */
    orderBy?: WaybillSnapshotOrderByWithRelationInput | WaybillSnapshotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaybillSnapshots.
     */
    cursor?: WaybillSnapshotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaybillSnapshots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaybillSnapshots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaybillSnapshots.
     */
    distinct?: WaybillSnapshotScalarFieldEnum | WaybillSnapshotScalarFieldEnum[]
  }

  /**
   * WaybillSnapshot findMany
   */
  export type WaybillSnapshotFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
    /**
     * Filter, which WaybillSnapshots to fetch.
     */
    where?: WaybillSnapshotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaybillSnapshots to fetch.
     */
    orderBy?: WaybillSnapshotOrderByWithRelationInput | WaybillSnapshotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WaybillSnapshots.
     */
    cursor?: WaybillSnapshotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaybillSnapshots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaybillSnapshots.
     */
    skip?: number
    distinct?: WaybillSnapshotScalarFieldEnum | WaybillSnapshotScalarFieldEnum[]
  }

  /**
   * WaybillSnapshot create
   */
  export type WaybillSnapshotCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
    /**
     * The data needed to create a WaybillSnapshot.
     */
    data: XOR<WaybillSnapshotCreateInput, WaybillSnapshotUncheckedCreateInput>
  }

  /**
   * WaybillSnapshot createMany
   */
  export type WaybillSnapshotCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WaybillSnapshots.
     */
    data: WaybillSnapshotCreateManyInput | WaybillSnapshotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaybillSnapshot createManyAndReturn
   */
  export type WaybillSnapshotCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many WaybillSnapshots.
     */
    data: WaybillSnapshotCreateManyInput | WaybillSnapshotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaybillSnapshot update
   */
  export type WaybillSnapshotUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
    /**
     * The data needed to update a WaybillSnapshot.
     */
    data: XOR<WaybillSnapshotUpdateInput, WaybillSnapshotUncheckedUpdateInput>
    /**
     * Choose, which WaybillSnapshot to update.
     */
    where: WaybillSnapshotWhereUniqueInput
  }

  /**
   * WaybillSnapshot updateMany
   */
  export type WaybillSnapshotUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WaybillSnapshots.
     */
    data: XOR<WaybillSnapshotUpdateManyMutationInput, WaybillSnapshotUncheckedUpdateManyInput>
    /**
     * Filter which WaybillSnapshots to update
     */
    where?: WaybillSnapshotWhereInput
  }

  /**
   * WaybillSnapshot upsert
   */
  export type WaybillSnapshotUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
    /**
     * The filter to search for the WaybillSnapshot to update in case it exists.
     */
    where: WaybillSnapshotWhereUniqueInput
    /**
     * In case the WaybillSnapshot found by the `where` argument doesn't exist, create a new WaybillSnapshot with this data.
     */
    create: XOR<WaybillSnapshotCreateInput, WaybillSnapshotUncheckedCreateInput>
    /**
     * In case the WaybillSnapshot was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WaybillSnapshotUpdateInput, WaybillSnapshotUncheckedUpdateInput>
  }

  /**
   * WaybillSnapshot delete
   */
  export type WaybillSnapshotDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
    /**
     * Filter which WaybillSnapshot to delete.
     */
    where: WaybillSnapshotWhereUniqueInput
  }

  /**
   * WaybillSnapshot deleteMany
   */
  export type WaybillSnapshotDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaybillSnapshots to delete
     */
    where?: WaybillSnapshotWhereInput
  }

  /**
   * WaybillSnapshot.tickets
   */
  export type WaybillSnapshot$ticketsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    where?: ExceptionTicketWhereInput
    orderBy?: ExceptionTicketOrderByWithRelationInput | ExceptionTicketOrderByWithRelationInput[]
    cursor?: ExceptionTicketWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExceptionTicketScalarFieldEnum | ExceptionTicketScalarFieldEnum[]
  }

  /**
   * WaybillSnapshot.scanRecords
   */
  export type WaybillSnapshot$scanRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    where?: ScanRecordWhereInput
    orderBy?: ScanRecordOrderByWithRelationInput | ScanRecordOrderByWithRelationInput[]
    cursor?: ScanRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ScanRecordScalarFieldEnum | ScanRecordScalarFieldEnum[]
  }

  /**
   * WaybillSnapshot without action
   */
  export type WaybillSnapshotDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaybillSnapshot
     */
    select?: WaybillSnapshotSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaybillSnapshotInclude<ExtArgs> | null
  }


  /**
   * Model ScanRecord
   */

  export type AggregateScanRecord = {
    _count: ScanRecordCountAggregateOutputType | null
    _avg: ScanRecordAvgAggregateOutputType | null
    _sum: ScanRecordSumAggregateOutputType | null
    _min: ScanRecordMinAggregateOutputType | null
    _max: ScanRecordMaxAggregateOutputType | null
  }

  export type ScanRecordAvgAggregateOutputType = {
    quantity: number | null
  }

  export type ScanRecordSumAggregateOutputType = {
    quantity: number | null
  }

  export type ScanRecordMinAggregateOutputType = {
    id: string | null
    waybillId: string | null
    skuCode: string | null
    skuName: string | null
    quantity: number | null
    operator: string | null
    scanTime: Date | null
    result: string | null
    qcStatus: string | null
    ruleId: string | null
    ticketId: string | null
    remark: string | null
  }

  export type ScanRecordMaxAggregateOutputType = {
    id: string | null
    waybillId: string | null
    skuCode: string | null
    skuName: string | null
    quantity: number | null
    operator: string | null
    scanTime: Date | null
    result: string | null
    qcStatus: string | null
    ruleId: string | null
    ticketId: string | null
    remark: string | null
  }

  export type ScanRecordCountAggregateOutputType = {
    id: number
    waybillId: number
    skuCode: number
    skuName: number
    quantity: number
    operator: number
    scanTime: number
    result: number
    qcStatus: number
    ruleId: number
    ticketId: number
    remark: number
    _all: number
  }


  export type ScanRecordAvgAggregateInputType = {
    quantity?: true
  }

  export type ScanRecordSumAggregateInputType = {
    quantity?: true
  }

  export type ScanRecordMinAggregateInputType = {
    id?: true
    waybillId?: true
    skuCode?: true
    skuName?: true
    quantity?: true
    operator?: true
    scanTime?: true
    result?: true
    qcStatus?: true
    ruleId?: true
    ticketId?: true
    remark?: true
  }

  export type ScanRecordMaxAggregateInputType = {
    id?: true
    waybillId?: true
    skuCode?: true
    skuName?: true
    quantity?: true
    operator?: true
    scanTime?: true
    result?: true
    qcStatus?: true
    ruleId?: true
    ticketId?: true
    remark?: true
  }

  export type ScanRecordCountAggregateInputType = {
    id?: true
    waybillId?: true
    skuCode?: true
    skuName?: true
    quantity?: true
    operator?: true
    scanTime?: true
    result?: true
    qcStatus?: true
    ruleId?: true
    ticketId?: true
    remark?: true
    _all?: true
  }

  export type ScanRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ScanRecord to aggregate.
     */
    where?: ScanRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScanRecords to fetch.
     */
    orderBy?: ScanRecordOrderByWithRelationInput | ScanRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ScanRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScanRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScanRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ScanRecords
    **/
    _count?: true | ScanRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ScanRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ScanRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ScanRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ScanRecordMaxAggregateInputType
  }

  export type GetScanRecordAggregateType<T extends ScanRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateScanRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateScanRecord[P]>
      : GetScalarType<T[P], AggregateScanRecord[P]>
  }




  export type ScanRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ScanRecordWhereInput
    orderBy?: ScanRecordOrderByWithAggregationInput | ScanRecordOrderByWithAggregationInput[]
    by: ScanRecordScalarFieldEnum[] | ScanRecordScalarFieldEnum
    having?: ScanRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ScanRecordCountAggregateInputType | true
    _avg?: ScanRecordAvgAggregateInputType
    _sum?: ScanRecordSumAggregateInputType
    _min?: ScanRecordMinAggregateInputType
    _max?: ScanRecordMaxAggregateInputType
  }

  export type ScanRecordGroupByOutputType = {
    id: string
    waybillId: string
    skuCode: string
    skuName: string
    quantity: number
    operator: string
    scanTime: Date
    result: string
    qcStatus: string
    ruleId: string | null
    ticketId: string | null
    remark: string | null
    _count: ScanRecordCountAggregateOutputType | null
    _avg: ScanRecordAvgAggregateOutputType | null
    _sum: ScanRecordSumAggregateOutputType | null
    _min: ScanRecordMinAggregateOutputType | null
    _max: ScanRecordMaxAggregateOutputType | null
  }

  type GetScanRecordGroupByPayload<T extends ScanRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ScanRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ScanRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ScanRecordGroupByOutputType[P]>
            : GetScalarType<T[P], ScanRecordGroupByOutputType[P]>
        }
      >
    >


  export type ScanRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waybillId?: boolean
    skuCode?: boolean
    skuName?: boolean
    quantity?: boolean
    operator?: boolean
    scanTime?: boolean
    result?: boolean
    qcStatus?: boolean
    ruleId?: boolean
    ticketId?: boolean
    remark?: boolean
    waybill?: boolean | WaybillSnapshotDefaultArgs<ExtArgs>
    ticket?: boolean | ScanRecord$ticketArgs<ExtArgs>
    rule?: boolean | ScanRecord$ruleArgs<ExtArgs>
  }, ExtArgs["result"]["scanRecord"]>

  export type ScanRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waybillId?: boolean
    skuCode?: boolean
    skuName?: boolean
    quantity?: boolean
    operator?: boolean
    scanTime?: boolean
    result?: boolean
    qcStatus?: boolean
    ruleId?: boolean
    ticketId?: boolean
    remark?: boolean
    waybill?: boolean | WaybillSnapshotDefaultArgs<ExtArgs>
    ticket?: boolean | ScanRecord$ticketArgs<ExtArgs>
    rule?: boolean | ScanRecord$ruleArgs<ExtArgs>
  }, ExtArgs["result"]["scanRecord"]>

  export type ScanRecordSelectScalar = {
    id?: boolean
    waybillId?: boolean
    skuCode?: boolean
    skuName?: boolean
    quantity?: boolean
    operator?: boolean
    scanTime?: boolean
    result?: boolean
    qcStatus?: boolean
    ruleId?: boolean
    ticketId?: boolean
    remark?: boolean
  }

  export type ScanRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waybill?: boolean | WaybillSnapshotDefaultArgs<ExtArgs>
    ticket?: boolean | ScanRecord$ticketArgs<ExtArgs>
    rule?: boolean | ScanRecord$ruleArgs<ExtArgs>
  }
  export type ScanRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waybill?: boolean | WaybillSnapshotDefaultArgs<ExtArgs>
    ticket?: boolean | ScanRecord$ticketArgs<ExtArgs>
    rule?: boolean | ScanRecord$ruleArgs<ExtArgs>
  }

  export type $ScanRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ScanRecord"
    objects: {
      waybill: Prisma.$WaybillSnapshotPayload<ExtArgs>
      ticket: Prisma.$ExceptionTicketPayload<ExtArgs> | null
      rule: Prisma.$QcRulePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      waybillId: string
      skuCode: string
      skuName: string
      quantity: number
      operator: string
      scanTime: Date
      result: string
      qcStatus: string
      ruleId: string | null
      ticketId: string | null
      remark: string | null
    }, ExtArgs["result"]["scanRecord"]>
    composites: {}
  }

  type ScanRecordGetPayload<S extends boolean | null | undefined | ScanRecordDefaultArgs> = $Result.GetResult<Prisma.$ScanRecordPayload, S>

  type ScanRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ScanRecordFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ScanRecordCountAggregateInputType | true
    }

  export interface ScanRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ScanRecord'], meta: { name: 'ScanRecord' } }
    /**
     * Find zero or one ScanRecord that matches the filter.
     * @param {ScanRecordFindUniqueArgs} args - Arguments to find a ScanRecord
     * @example
     * // Get one ScanRecord
     * const scanRecord = await prisma.scanRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ScanRecordFindUniqueArgs>(args: SelectSubset<T, ScanRecordFindUniqueArgs<ExtArgs>>): Prisma__ScanRecordClient<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ScanRecord that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ScanRecordFindUniqueOrThrowArgs} args - Arguments to find a ScanRecord
     * @example
     * // Get one ScanRecord
     * const scanRecord = await prisma.scanRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ScanRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, ScanRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ScanRecordClient<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ScanRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScanRecordFindFirstArgs} args - Arguments to find a ScanRecord
     * @example
     * // Get one ScanRecord
     * const scanRecord = await prisma.scanRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ScanRecordFindFirstArgs>(args?: SelectSubset<T, ScanRecordFindFirstArgs<ExtArgs>>): Prisma__ScanRecordClient<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ScanRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScanRecordFindFirstOrThrowArgs} args - Arguments to find a ScanRecord
     * @example
     * // Get one ScanRecord
     * const scanRecord = await prisma.scanRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ScanRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, ScanRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__ScanRecordClient<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ScanRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScanRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ScanRecords
     * const scanRecords = await prisma.scanRecord.findMany()
     * 
     * // Get first 10 ScanRecords
     * const scanRecords = await prisma.scanRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const scanRecordWithIdOnly = await prisma.scanRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ScanRecordFindManyArgs>(args?: SelectSubset<T, ScanRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ScanRecord.
     * @param {ScanRecordCreateArgs} args - Arguments to create a ScanRecord.
     * @example
     * // Create one ScanRecord
     * const ScanRecord = await prisma.scanRecord.create({
     *   data: {
     *     // ... data to create a ScanRecord
     *   }
     * })
     * 
     */
    create<T extends ScanRecordCreateArgs>(args: SelectSubset<T, ScanRecordCreateArgs<ExtArgs>>): Prisma__ScanRecordClient<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ScanRecords.
     * @param {ScanRecordCreateManyArgs} args - Arguments to create many ScanRecords.
     * @example
     * // Create many ScanRecords
     * const scanRecord = await prisma.scanRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ScanRecordCreateManyArgs>(args?: SelectSubset<T, ScanRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ScanRecords and returns the data saved in the database.
     * @param {ScanRecordCreateManyAndReturnArgs} args - Arguments to create many ScanRecords.
     * @example
     * // Create many ScanRecords
     * const scanRecord = await prisma.scanRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ScanRecords and only return the `id`
     * const scanRecordWithIdOnly = await prisma.scanRecord.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ScanRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, ScanRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ScanRecord.
     * @param {ScanRecordDeleteArgs} args - Arguments to delete one ScanRecord.
     * @example
     * // Delete one ScanRecord
     * const ScanRecord = await prisma.scanRecord.delete({
     *   where: {
     *     // ... filter to delete one ScanRecord
     *   }
     * })
     * 
     */
    delete<T extends ScanRecordDeleteArgs>(args: SelectSubset<T, ScanRecordDeleteArgs<ExtArgs>>): Prisma__ScanRecordClient<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ScanRecord.
     * @param {ScanRecordUpdateArgs} args - Arguments to update one ScanRecord.
     * @example
     * // Update one ScanRecord
     * const scanRecord = await prisma.scanRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ScanRecordUpdateArgs>(args: SelectSubset<T, ScanRecordUpdateArgs<ExtArgs>>): Prisma__ScanRecordClient<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ScanRecords.
     * @param {ScanRecordDeleteManyArgs} args - Arguments to filter ScanRecords to delete.
     * @example
     * // Delete a few ScanRecords
     * const { count } = await prisma.scanRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ScanRecordDeleteManyArgs>(args?: SelectSubset<T, ScanRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ScanRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScanRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ScanRecords
     * const scanRecord = await prisma.scanRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ScanRecordUpdateManyArgs>(args: SelectSubset<T, ScanRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ScanRecord.
     * @param {ScanRecordUpsertArgs} args - Arguments to update or create a ScanRecord.
     * @example
     * // Update or create a ScanRecord
     * const scanRecord = await prisma.scanRecord.upsert({
     *   create: {
     *     // ... data to create a ScanRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ScanRecord we want to update
     *   }
     * })
     */
    upsert<T extends ScanRecordUpsertArgs>(args: SelectSubset<T, ScanRecordUpsertArgs<ExtArgs>>): Prisma__ScanRecordClient<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ScanRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScanRecordCountArgs} args - Arguments to filter ScanRecords to count.
     * @example
     * // Count the number of ScanRecords
     * const count = await prisma.scanRecord.count({
     *   where: {
     *     // ... the filter for the ScanRecords we want to count
     *   }
     * })
    **/
    count<T extends ScanRecordCountArgs>(
      args?: Subset<T, ScanRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ScanRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ScanRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScanRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ScanRecordAggregateArgs>(args: Subset<T, ScanRecordAggregateArgs>): Prisma.PrismaPromise<GetScanRecordAggregateType<T>>

    /**
     * Group by ScanRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ScanRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ScanRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ScanRecordGroupByArgs['orderBy'] }
        : { orderBy?: ScanRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ScanRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetScanRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ScanRecord model
   */
  readonly fields: ScanRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ScanRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ScanRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    waybill<T extends WaybillSnapshotDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WaybillSnapshotDefaultArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    ticket<T extends ScanRecord$ticketArgs<ExtArgs> = {}>(args?: Subset<T, ScanRecord$ticketArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    rule<T extends ScanRecord$ruleArgs<ExtArgs> = {}>(args?: Subset<T, ScanRecord$ruleArgs<ExtArgs>>): Prisma__QcRuleClient<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ScanRecord model
   */ 
  interface ScanRecordFieldRefs {
    readonly id: FieldRef<"ScanRecord", 'String'>
    readonly waybillId: FieldRef<"ScanRecord", 'String'>
    readonly skuCode: FieldRef<"ScanRecord", 'String'>
    readonly skuName: FieldRef<"ScanRecord", 'String'>
    readonly quantity: FieldRef<"ScanRecord", 'Int'>
    readonly operator: FieldRef<"ScanRecord", 'String'>
    readonly scanTime: FieldRef<"ScanRecord", 'DateTime'>
    readonly result: FieldRef<"ScanRecord", 'String'>
    readonly qcStatus: FieldRef<"ScanRecord", 'String'>
    readonly ruleId: FieldRef<"ScanRecord", 'String'>
    readonly ticketId: FieldRef<"ScanRecord", 'String'>
    readonly remark: FieldRef<"ScanRecord", 'String'>
  }
    

  // Custom InputTypes
  /**
   * ScanRecord findUnique
   */
  export type ScanRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    /**
     * Filter, which ScanRecord to fetch.
     */
    where: ScanRecordWhereUniqueInput
  }

  /**
   * ScanRecord findUniqueOrThrow
   */
  export type ScanRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    /**
     * Filter, which ScanRecord to fetch.
     */
    where: ScanRecordWhereUniqueInput
  }

  /**
   * ScanRecord findFirst
   */
  export type ScanRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    /**
     * Filter, which ScanRecord to fetch.
     */
    where?: ScanRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScanRecords to fetch.
     */
    orderBy?: ScanRecordOrderByWithRelationInput | ScanRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ScanRecords.
     */
    cursor?: ScanRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScanRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScanRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ScanRecords.
     */
    distinct?: ScanRecordScalarFieldEnum | ScanRecordScalarFieldEnum[]
  }

  /**
   * ScanRecord findFirstOrThrow
   */
  export type ScanRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    /**
     * Filter, which ScanRecord to fetch.
     */
    where?: ScanRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScanRecords to fetch.
     */
    orderBy?: ScanRecordOrderByWithRelationInput | ScanRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ScanRecords.
     */
    cursor?: ScanRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScanRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScanRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ScanRecords.
     */
    distinct?: ScanRecordScalarFieldEnum | ScanRecordScalarFieldEnum[]
  }

  /**
   * ScanRecord findMany
   */
  export type ScanRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    /**
     * Filter, which ScanRecords to fetch.
     */
    where?: ScanRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ScanRecords to fetch.
     */
    orderBy?: ScanRecordOrderByWithRelationInput | ScanRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ScanRecords.
     */
    cursor?: ScanRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ScanRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ScanRecords.
     */
    skip?: number
    distinct?: ScanRecordScalarFieldEnum | ScanRecordScalarFieldEnum[]
  }

  /**
   * ScanRecord create
   */
  export type ScanRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a ScanRecord.
     */
    data: XOR<ScanRecordCreateInput, ScanRecordUncheckedCreateInput>
  }

  /**
   * ScanRecord createMany
   */
  export type ScanRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ScanRecords.
     */
    data: ScanRecordCreateManyInput | ScanRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ScanRecord createManyAndReturn
   */
  export type ScanRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ScanRecords.
     */
    data: ScanRecordCreateManyInput | ScanRecordCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ScanRecord update
   */
  export type ScanRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a ScanRecord.
     */
    data: XOR<ScanRecordUpdateInput, ScanRecordUncheckedUpdateInput>
    /**
     * Choose, which ScanRecord to update.
     */
    where: ScanRecordWhereUniqueInput
  }

  /**
   * ScanRecord updateMany
   */
  export type ScanRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ScanRecords.
     */
    data: XOR<ScanRecordUpdateManyMutationInput, ScanRecordUncheckedUpdateManyInput>
    /**
     * Filter which ScanRecords to update
     */
    where?: ScanRecordWhereInput
  }

  /**
   * ScanRecord upsert
   */
  export type ScanRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the ScanRecord to update in case it exists.
     */
    where: ScanRecordWhereUniqueInput
    /**
     * In case the ScanRecord found by the `where` argument doesn't exist, create a new ScanRecord with this data.
     */
    create: XOR<ScanRecordCreateInput, ScanRecordUncheckedCreateInput>
    /**
     * In case the ScanRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ScanRecordUpdateInput, ScanRecordUncheckedUpdateInput>
  }

  /**
   * ScanRecord delete
   */
  export type ScanRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    /**
     * Filter which ScanRecord to delete.
     */
    where: ScanRecordWhereUniqueInput
  }

  /**
   * ScanRecord deleteMany
   */
  export type ScanRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ScanRecords to delete
     */
    where?: ScanRecordWhereInput
  }

  /**
   * ScanRecord.ticket
   */
  export type ScanRecord$ticketArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    where?: ExceptionTicketWhereInput
  }

  /**
   * ScanRecord.rule
   */
  export type ScanRecord$ruleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    where?: QcRuleWhereInput
  }

  /**
   * ScanRecord without action
   */
  export type ScanRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
  }


  /**
   * Model QcRule
   */

  export type AggregateQcRule = {
    _count: QcRuleCountAggregateOutputType | null
    _avg: QcRuleAvgAggregateOutputType | null
    _sum: QcRuleSumAggregateOutputType | null
    _min: QcRuleMinAggregateOutputType | null
    _max: QcRuleMaxAggregateOutputType | null
  }

  export type QcRuleAvgAggregateOutputType = {
    initApprovalLevel: number | null
  }

  export type QcRuleSumAggregateOutputType = {
    initApprovalLevel: number | null
  }

  export type QcRuleMinAggregateOutputType = {
    id: string | null
    ruleName: string | null
    conditionType: string | null
    threshold: string | null
    severity: string | null
    autoTicket: boolean | null
    initApprovalLevel: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type QcRuleMaxAggregateOutputType = {
    id: string | null
    ruleName: string | null
    conditionType: string | null
    threshold: string | null
    severity: string | null
    autoTicket: boolean | null
    initApprovalLevel: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type QcRuleCountAggregateOutputType = {
    id: number
    ruleName: number
    conditionType: number
    threshold: number
    severity: number
    autoTicket: number
    initApprovalLevel: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type QcRuleAvgAggregateInputType = {
    initApprovalLevel?: true
  }

  export type QcRuleSumAggregateInputType = {
    initApprovalLevel?: true
  }

  export type QcRuleMinAggregateInputType = {
    id?: true
    ruleName?: true
    conditionType?: true
    threshold?: true
    severity?: true
    autoTicket?: true
    initApprovalLevel?: true
    createdAt?: true
    updatedAt?: true
  }

  export type QcRuleMaxAggregateInputType = {
    id?: true
    ruleName?: true
    conditionType?: true
    threshold?: true
    severity?: true
    autoTicket?: true
    initApprovalLevel?: true
    createdAt?: true
    updatedAt?: true
  }

  export type QcRuleCountAggregateInputType = {
    id?: true
    ruleName?: true
    conditionType?: true
    threshold?: true
    severity?: true
    autoTicket?: true
    initApprovalLevel?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type QcRuleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which QcRule to aggregate.
     */
    where?: QcRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of QcRules to fetch.
     */
    orderBy?: QcRuleOrderByWithRelationInput | QcRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: QcRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` QcRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` QcRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned QcRules
    **/
    _count?: true | QcRuleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: QcRuleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: QcRuleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: QcRuleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: QcRuleMaxAggregateInputType
  }

  export type GetQcRuleAggregateType<T extends QcRuleAggregateArgs> = {
        [P in keyof T & keyof AggregateQcRule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateQcRule[P]>
      : GetScalarType<T[P], AggregateQcRule[P]>
  }




  export type QcRuleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QcRuleWhereInput
    orderBy?: QcRuleOrderByWithAggregationInput | QcRuleOrderByWithAggregationInput[]
    by: QcRuleScalarFieldEnum[] | QcRuleScalarFieldEnum
    having?: QcRuleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: QcRuleCountAggregateInputType | true
    _avg?: QcRuleAvgAggregateInputType
    _sum?: QcRuleSumAggregateInputType
    _min?: QcRuleMinAggregateInputType
    _max?: QcRuleMaxAggregateInputType
  }

  export type QcRuleGroupByOutputType = {
    id: string
    ruleName: string
    conditionType: string
    threshold: string
    severity: string
    autoTicket: boolean
    initApprovalLevel: number
    createdAt: Date
    updatedAt: Date
    _count: QcRuleCountAggregateOutputType | null
    _avg: QcRuleAvgAggregateOutputType | null
    _sum: QcRuleSumAggregateOutputType | null
    _min: QcRuleMinAggregateOutputType | null
    _max: QcRuleMaxAggregateOutputType | null
  }

  type GetQcRuleGroupByPayload<T extends QcRuleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<QcRuleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof QcRuleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], QcRuleGroupByOutputType[P]>
            : GetScalarType<T[P], QcRuleGroupByOutputType[P]>
        }
      >
    >


  export type QcRuleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ruleName?: boolean
    conditionType?: boolean
    threshold?: boolean
    severity?: boolean
    autoTicket?: boolean
    initApprovalLevel?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    scanRecords?: boolean | QcRule$scanRecordsArgs<ExtArgs>
    _count?: boolean | QcRuleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["qcRule"]>

  export type QcRuleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ruleName?: boolean
    conditionType?: boolean
    threshold?: boolean
    severity?: boolean
    autoTicket?: boolean
    initApprovalLevel?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["qcRule"]>

  export type QcRuleSelectScalar = {
    id?: boolean
    ruleName?: boolean
    conditionType?: boolean
    threshold?: boolean
    severity?: boolean
    autoTicket?: boolean
    initApprovalLevel?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type QcRuleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    scanRecords?: boolean | QcRule$scanRecordsArgs<ExtArgs>
    _count?: boolean | QcRuleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type QcRuleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $QcRulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "QcRule"
    objects: {
      scanRecords: Prisma.$ScanRecordPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ruleName: string
      conditionType: string
      threshold: string
      severity: string
      autoTicket: boolean
      initApprovalLevel: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["qcRule"]>
    composites: {}
  }

  type QcRuleGetPayload<S extends boolean | null | undefined | QcRuleDefaultArgs> = $Result.GetResult<Prisma.$QcRulePayload, S>

  type QcRuleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<QcRuleFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: QcRuleCountAggregateInputType | true
    }

  export interface QcRuleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['QcRule'], meta: { name: 'QcRule' } }
    /**
     * Find zero or one QcRule that matches the filter.
     * @param {QcRuleFindUniqueArgs} args - Arguments to find a QcRule
     * @example
     * // Get one QcRule
     * const qcRule = await prisma.qcRule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends QcRuleFindUniqueArgs>(args: SelectSubset<T, QcRuleFindUniqueArgs<ExtArgs>>): Prisma__QcRuleClient<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one QcRule that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {QcRuleFindUniqueOrThrowArgs} args - Arguments to find a QcRule
     * @example
     * // Get one QcRule
     * const qcRule = await prisma.qcRule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends QcRuleFindUniqueOrThrowArgs>(args: SelectSubset<T, QcRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__QcRuleClient<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first QcRule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QcRuleFindFirstArgs} args - Arguments to find a QcRule
     * @example
     * // Get one QcRule
     * const qcRule = await prisma.qcRule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends QcRuleFindFirstArgs>(args?: SelectSubset<T, QcRuleFindFirstArgs<ExtArgs>>): Prisma__QcRuleClient<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first QcRule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QcRuleFindFirstOrThrowArgs} args - Arguments to find a QcRule
     * @example
     * // Get one QcRule
     * const qcRule = await prisma.qcRule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends QcRuleFindFirstOrThrowArgs>(args?: SelectSubset<T, QcRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma__QcRuleClient<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more QcRules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QcRuleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all QcRules
     * const qcRules = await prisma.qcRule.findMany()
     * 
     * // Get first 10 QcRules
     * const qcRules = await prisma.qcRule.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const qcRuleWithIdOnly = await prisma.qcRule.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends QcRuleFindManyArgs>(args?: SelectSubset<T, QcRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a QcRule.
     * @param {QcRuleCreateArgs} args - Arguments to create a QcRule.
     * @example
     * // Create one QcRule
     * const QcRule = await prisma.qcRule.create({
     *   data: {
     *     // ... data to create a QcRule
     *   }
     * })
     * 
     */
    create<T extends QcRuleCreateArgs>(args: SelectSubset<T, QcRuleCreateArgs<ExtArgs>>): Prisma__QcRuleClient<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many QcRules.
     * @param {QcRuleCreateManyArgs} args - Arguments to create many QcRules.
     * @example
     * // Create many QcRules
     * const qcRule = await prisma.qcRule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends QcRuleCreateManyArgs>(args?: SelectSubset<T, QcRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many QcRules and returns the data saved in the database.
     * @param {QcRuleCreateManyAndReturnArgs} args - Arguments to create many QcRules.
     * @example
     * // Create many QcRules
     * const qcRule = await prisma.qcRule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many QcRules and only return the `id`
     * const qcRuleWithIdOnly = await prisma.qcRule.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends QcRuleCreateManyAndReturnArgs>(args?: SelectSubset<T, QcRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a QcRule.
     * @param {QcRuleDeleteArgs} args - Arguments to delete one QcRule.
     * @example
     * // Delete one QcRule
     * const QcRule = await prisma.qcRule.delete({
     *   where: {
     *     // ... filter to delete one QcRule
     *   }
     * })
     * 
     */
    delete<T extends QcRuleDeleteArgs>(args: SelectSubset<T, QcRuleDeleteArgs<ExtArgs>>): Prisma__QcRuleClient<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one QcRule.
     * @param {QcRuleUpdateArgs} args - Arguments to update one QcRule.
     * @example
     * // Update one QcRule
     * const qcRule = await prisma.qcRule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends QcRuleUpdateArgs>(args: SelectSubset<T, QcRuleUpdateArgs<ExtArgs>>): Prisma__QcRuleClient<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more QcRules.
     * @param {QcRuleDeleteManyArgs} args - Arguments to filter QcRules to delete.
     * @example
     * // Delete a few QcRules
     * const { count } = await prisma.qcRule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends QcRuleDeleteManyArgs>(args?: SelectSubset<T, QcRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more QcRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QcRuleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many QcRules
     * const qcRule = await prisma.qcRule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends QcRuleUpdateManyArgs>(args: SelectSubset<T, QcRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one QcRule.
     * @param {QcRuleUpsertArgs} args - Arguments to update or create a QcRule.
     * @example
     * // Update or create a QcRule
     * const qcRule = await prisma.qcRule.upsert({
     *   create: {
     *     // ... data to create a QcRule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the QcRule we want to update
     *   }
     * })
     */
    upsert<T extends QcRuleUpsertArgs>(args: SelectSubset<T, QcRuleUpsertArgs<ExtArgs>>): Prisma__QcRuleClient<$Result.GetResult<Prisma.$QcRulePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of QcRules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QcRuleCountArgs} args - Arguments to filter QcRules to count.
     * @example
     * // Count the number of QcRules
     * const count = await prisma.qcRule.count({
     *   where: {
     *     // ... the filter for the QcRules we want to count
     *   }
     * })
    **/
    count<T extends QcRuleCountArgs>(
      args?: Subset<T, QcRuleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], QcRuleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a QcRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QcRuleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends QcRuleAggregateArgs>(args: Subset<T, QcRuleAggregateArgs>): Prisma.PrismaPromise<GetQcRuleAggregateType<T>>

    /**
     * Group by QcRule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QcRuleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends QcRuleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: QcRuleGroupByArgs['orderBy'] }
        : { orderBy?: QcRuleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, QcRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQcRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the QcRule model
   */
  readonly fields: QcRuleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for QcRule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__QcRuleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    scanRecords<T extends QcRule$scanRecordsArgs<ExtArgs> = {}>(args?: Subset<T, QcRule$scanRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the QcRule model
   */ 
  interface QcRuleFieldRefs {
    readonly id: FieldRef<"QcRule", 'String'>
    readonly ruleName: FieldRef<"QcRule", 'String'>
    readonly conditionType: FieldRef<"QcRule", 'String'>
    readonly threshold: FieldRef<"QcRule", 'String'>
    readonly severity: FieldRef<"QcRule", 'String'>
    readonly autoTicket: FieldRef<"QcRule", 'Boolean'>
    readonly initApprovalLevel: FieldRef<"QcRule", 'Int'>
    readonly createdAt: FieldRef<"QcRule", 'DateTime'>
    readonly updatedAt: FieldRef<"QcRule", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * QcRule findUnique
   */
  export type QcRuleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    /**
     * Filter, which QcRule to fetch.
     */
    where: QcRuleWhereUniqueInput
  }

  /**
   * QcRule findUniqueOrThrow
   */
  export type QcRuleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    /**
     * Filter, which QcRule to fetch.
     */
    where: QcRuleWhereUniqueInput
  }

  /**
   * QcRule findFirst
   */
  export type QcRuleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    /**
     * Filter, which QcRule to fetch.
     */
    where?: QcRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of QcRules to fetch.
     */
    orderBy?: QcRuleOrderByWithRelationInput | QcRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for QcRules.
     */
    cursor?: QcRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` QcRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` QcRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of QcRules.
     */
    distinct?: QcRuleScalarFieldEnum | QcRuleScalarFieldEnum[]
  }

  /**
   * QcRule findFirstOrThrow
   */
  export type QcRuleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    /**
     * Filter, which QcRule to fetch.
     */
    where?: QcRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of QcRules to fetch.
     */
    orderBy?: QcRuleOrderByWithRelationInput | QcRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for QcRules.
     */
    cursor?: QcRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` QcRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` QcRules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of QcRules.
     */
    distinct?: QcRuleScalarFieldEnum | QcRuleScalarFieldEnum[]
  }

  /**
   * QcRule findMany
   */
  export type QcRuleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    /**
     * Filter, which QcRules to fetch.
     */
    where?: QcRuleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of QcRules to fetch.
     */
    orderBy?: QcRuleOrderByWithRelationInput | QcRuleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing QcRules.
     */
    cursor?: QcRuleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` QcRules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` QcRules.
     */
    skip?: number
    distinct?: QcRuleScalarFieldEnum | QcRuleScalarFieldEnum[]
  }

  /**
   * QcRule create
   */
  export type QcRuleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    /**
     * The data needed to create a QcRule.
     */
    data: XOR<QcRuleCreateInput, QcRuleUncheckedCreateInput>
  }

  /**
   * QcRule createMany
   */
  export type QcRuleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many QcRules.
     */
    data: QcRuleCreateManyInput | QcRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * QcRule createManyAndReturn
   */
  export type QcRuleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many QcRules.
     */
    data: QcRuleCreateManyInput | QcRuleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * QcRule update
   */
  export type QcRuleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    /**
     * The data needed to update a QcRule.
     */
    data: XOR<QcRuleUpdateInput, QcRuleUncheckedUpdateInput>
    /**
     * Choose, which QcRule to update.
     */
    where: QcRuleWhereUniqueInput
  }

  /**
   * QcRule updateMany
   */
  export type QcRuleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update QcRules.
     */
    data: XOR<QcRuleUpdateManyMutationInput, QcRuleUncheckedUpdateManyInput>
    /**
     * Filter which QcRules to update
     */
    where?: QcRuleWhereInput
  }

  /**
   * QcRule upsert
   */
  export type QcRuleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    /**
     * The filter to search for the QcRule to update in case it exists.
     */
    where: QcRuleWhereUniqueInput
    /**
     * In case the QcRule found by the `where` argument doesn't exist, create a new QcRule with this data.
     */
    create: XOR<QcRuleCreateInput, QcRuleUncheckedCreateInput>
    /**
     * In case the QcRule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<QcRuleUpdateInput, QcRuleUncheckedUpdateInput>
  }

  /**
   * QcRule delete
   */
  export type QcRuleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
    /**
     * Filter which QcRule to delete.
     */
    where: QcRuleWhereUniqueInput
  }

  /**
   * QcRule deleteMany
   */
  export type QcRuleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which QcRules to delete
     */
    where?: QcRuleWhereInput
  }

  /**
   * QcRule.scanRecords
   */
  export type QcRule$scanRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    where?: ScanRecordWhereInput
    orderBy?: ScanRecordOrderByWithRelationInput | ScanRecordOrderByWithRelationInput[]
    cursor?: ScanRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ScanRecordScalarFieldEnum | ScanRecordScalarFieldEnum[]
  }

  /**
   * QcRule without action
   */
  export type QcRuleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QcRule
     */
    select?: QcRuleSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QcRuleInclude<ExtArgs> | null
  }


  /**
   * Model ExceptionTicket
   */

  export type AggregateExceptionTicket = {
    _count: ExceptionTicketCountAggregateOutputType | null
    _avg: ExceptionTicketAvgAggregateOutputType | null
    _sum: ExceptionTicketSumAggregateOutputType | null
    _min: ExceptionTicketMinAggregateOutputType | null
    _max: ExceptionTicketMaxAggregateOutputType | null
  }

  export type ExceptionTicketAvgAggregateOutputType = {
    resubmitCount: number | null
    version: number | null
  }

  export type ExceptionTicketSumAggregateOutputType = {
    resubmitCount: number | null
    version: number | null
  }

  export type ExceptionTicketMinAggregateOutputType = {
    id: string | null
    waybillId: string | null
    source: string | null
    type: string | null
    status: string | null
    submitter: string | null
    submitTime: Date | null
    resubmitCount: number | null
    version: number | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ExceptionTicketMaxAggregateOutputType = {
    id: string | null
    waybillId: string | null
    source: string | null
    type: string | null
    status: string | null
    submitter: string | null
    submitTime: Date | null
    resubmitCount: number | null
    version: number | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ExceptionTicketCountAggregateOutputType = {
    id: number
    waybillId: number
    source: number
    type: number
    status: number
    submitter: number
    submitTime: number
    resubmitCount: number
    version: number
    description: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ExceptionTicketAvgAggregateInputType = {
    resubmitCount?: true
    version?: true
  }

  export type ExceptionTicketSumAggregateInputType = {
    resubmitCount?: true
    version?: true
  }

  export type ExceptionTicketMinAggregateInputType = {
    id?: true
    waybillId?: true
    source?: true
    type?: true
    status?: true
    submitter?: true
    submitTime?: true
    resubmitCount?: true
    version?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ExceptionTicketMaxAggregateInputType = {
    id?: true
    waybillId?: true
    source?: true
    type?: true
    status?: true
    submitter?: true
    submitTime?: true
    resubmitCount?: true
    version?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ExceptionTicketCountAggregateInputType = {
    id?: true
    waybillId?: true
    source?: true
    type?: true
    status?: true
    submitter?: true
    submitTime?: true
    resubmitCount?: true
    version?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ExceptionTicketAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExceptionTicket to aggregate.
     */
    where?: ExceptionTicketWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExceptionTickets to fetch.
     */
    orderBy?: ExceptionTicketOrderByWithRelationInput | ExceptionTicketOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExceptionTicketWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExceptionTickets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExceptionTickets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ExceptionTickets
    **/
    _count?: true | ExceptionTicketCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExceptionTicketAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExceptionTicketSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExceptionTicketMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExceptionTicketMaxAggregateInputType
  }

  export type GetExceptionTicketAggregateType<T extends ExceptionTicketAggregateArgs> = {
        [P in keyof T & keyof AggregateExceptionTicket]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExceptionTicket[P]>
      : GetScalarType<T[P], AggregateExceptionTicket[P]>
  }




  export type ExceptionTicketGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExceptionTicketWhereInput
    orderBy?: ExceptionTicketOrderByWithAggregationInput | ExceptionTicketOrderByWithAggregationInput[]
    by: ExceptionTicketScalarFieldEnum[] | ExceptionTicketScalarFieldEnum
    having?: ExceptionTicketScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExceptionTicketCountAggregateInputType | true
    _avg?: ExceptionTicketAvgAggregateInputType
    _sum?: ExceptionTicketSumAggregateInputType
    _min?: ExceptionTicketMinAggregateInputType
    _max?: ExceptionTicketMaxAggregateInputType
  }

  export type ExceptionTicketGroupByOutputType = {
    id: string
    waybillId: string
    source: string
    type: string
    status: string
    submitter: string
    submitTime: Date
    resubmitCount: number
    version: number
    description: string | null
    createdAt: Date
    updatedAt: Date
    _count: ExceptionTicketCountAggregateOutputType | null
    _avg: ExceptionTicketAvgAggregateOutputType | null
    _sum: ExceptionTicketSumAggregateOutputType | null
    _min: ExceptionTicketMinAggregateOutputType | null
    _max: ExceptionTicketMaxAggregateOutputType | null
  }

  type GetExceptionTicketGroupByPayload<T extends ExceptionTicketGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExceptionTicketGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExceptionTicketGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExceptionTicketGroupByOutputType[P]>
            : GetScalarType<T[P], ExceptionTicketGroupByOutputType[P]>
        }
      >
    >


  export type ExceptionTicketSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waybillId?: boolean
    source?: boolean
    type?: boolean
    status?: boolean
    submitter?: boolean
    submitTime?: boolean
    resubmitCount?: boolean
    version?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    waybill?: boolean | WaybillSnapshotDefaultArgs<ExtArgs>
    scanRecords?: boolean | ExceptionTicket$scanRecordsArgs<ExtArgs>
    approvals?: boolean | ExceptionTicket$approvalsArgs<ExtArgs>
    payouts?: boolean | ExceptionTicket$payoutsArgs<ExtArgs>
    inventoryLogs?: boolean | ExceptionTicket$inventoryLogsArgs<ExtArgs>
    _count?: boolean | ExceptionTicketCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["exceptionTicket"]>

  export type ExceptionTicketSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waybillId?: boolean
    source?: boolean
    type?: boolean
    status?: boolean
    submitter?: boolean
    submitTime?: boolean
    resubmitCount?: boolean
    version?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    waybill?: boolean | WaybillSnapshotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["exceptionTicket"]>

  export type ExceptionTicketSelectScalar = {
    id?: boolean
    waybillId?: boolean
    source?: boolean
    type?: boolean
    status?: boolean
    submitter?: boolean
    submitTime?: boolean
    resubmitCount?: boolean
    version?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ExceptionTicketInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waybill?: boolean | WaybillSnapshotDefaultArgs<ExtArgs>
    scanRecords?: boolean | ExceptionTicket$scanRecordsArgs<ExtArgs>
    approvals?: boolean | ExceptionTicket$approvalsArgs<ExtArgs>
    payouts?: boolean | ExceptionTicket$payoutsArgs<ExtArgs>
    inventoryLogs?: boolean | ExceptionTicket$inventoryLogsArgs<ExtArgs>
    _count?: boolean | ExceptionTicketCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ExceptionTicketIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waybill?: boolean | WaybillSnapshotDefaultArgs<ExtArgs>
  }

  export type $ExceptionTicketPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ExceptionTicket"
    objects: {
      waybill: Prisma.$WaybillSnapshotPayload<ExtArgs>
      scanRecords: Prisma.$ScanRecordPayload<ExtArgs>[]
      approvals: Prisma.$ApprovalRecordPayload<ExtArgs>[]
      payouts: Prisma.$PayoutRecordPayload<ExtArgs>[]
      inventoryLogs: Prisma.$InventoryRecordPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      waybillId: string
      source: string
      type: string
      status: string
      submitter: string
      submitTime: Date
      resubmitCount: number
      version: number
      description: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["exceptionTicket"]>
    composites: {}
  }

  type ExceptionTicketGetPayload<S extends boolean | null | undefined | ExceptionTicketDefaultArgs> = $Result.GetResult<Prisma.$ExceptionTicketPayload, S>

  type ExceptionTicketCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ExceptionTicketFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ExceptionTicketCountAggregateInputType | true
    }

  export interface ExceptionTicketDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ExceptionTicket'], meta: { name: 'ExceptionTicket' } }
    /**
     * Find zero or one ExceptionTicket that matches the filter.
     * @param {ExceptionTicketFindUniqueArgs} args - Arguments to find a ExceptionTicket
     * @example
     * // Get one ExceptionTicket
     * const exceptionTicket = await prisma.exceptionTicket.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExceptionTicketFindUniqueArgs>(args: SelectSubset<T, ExceptionTicketFindUniqueArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ExceptionTicket that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ExceptionTicketFindUniqueOrThrowArgs} args - Arguments to find a ExceptionTicket
     * @example
     * // Get one ExceptionTicket
     * const exceptionTicket = await prisma.exceptionTicket.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExceptionTicketFindUniqueOrThrowArgs>(args: SelectSubset<T, ExceptionTicketFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ExceptionTicket that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExceptionTicketFindFirstArgs} args - Arguments to find a ExceptionTicket
     * @example
     * // Get one ExceptionTicket
     * const exceptionTicket = await prisma.exceptionTicket.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExceptionTicketFindFirstArgs>(args?: SelectSubset<T, ExceptionTicketFindFirstArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ExceptionTicket that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExceptionTicketFindFirstOrThrowArgs} args - Arguments to find a ExceptionTicket
     * @example
     * // Get one ExceptionTicket
     * const exceptionTicket = await prisma.exceptionTicket.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExceptionTicketFindFirstOrThrowArgs>(args?: SelectSubset<T, ExceptionTicketFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ExceptionTickets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExceptionTicketFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ExceptionTickets
     * const exceptionTickets = await prisma.exceptionTicket.findMany()
     * 
     * // Get first 10 ExceptionTickets
     * const exceptionTickets = await prisma.exceptionTicket.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const exceptionTicketWithIdOnly = await prisma.exceptionTicket.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExceptionTicketFindManyArgs>(args?: SelectSubset<T, ExceptionTicketFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ExceptionTicket.
     * @param {ExceptionTicketCreateArgs} args - Arguments to create a ExceptionTicket.
     * @example
     * // Create one ExceptionTicket
     * const ExceptionTicket = await prisma.exceptionTicket.create({
     *   data: {
     *     // ... data to create a ExceptionTicket
     *   }
     * })
     * 
     */
    create<T extends ExceptionTicketCreateArgs>(args: SelectSubset<T, ExceptionTicketCreateArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ExceptionTickets.
     * @param {ExceptionTicketCreateManyArgs} args - Arguments to create many ExceptionTickets.
     * @example
     * // Create many ExceptionTickets
     * const exceptionTicket = await prisma.exceptionTicket.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExceptionTicketCreateManyArgs>(args?: SelectSubset<T, ExceptionTicketCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ExceptionTickets and returns the data saved in the database.
     * @param {ExceptionTicketCreateManyAndReturnArgs} args - Arguments to create many ExceptionTickets.
     * @example
     * // Create many ExceptionTickets
     * const exceptionTicket = await prisma.exceptionTicket.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ExceptionTickets and only return the `id`
     * const exceptionTicketWithIdOnly = await prisma.exceptionTicket.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExceptionTicketCreateManyAndReturnArgs>(args?: SelectSubset<T, ExceptionTicketCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ExceptionTicket.
     * @param {ExceptionTicketDeleteArgs} args - Arguments to delete one ExceptionTicket.
     * @example
     * // Delete one ExceptionTicket
     * const ExceptionTicket = await prisma.exceptionTicket.delete({
     *   where: {
     *     // ... filter to delete one ExceptionTicket
     *   }
     * })
     * 
     */
    delete<T extends ExceptionTicketDeleteArgs>(args: SelectSubset<T, ExceptionTicketDeleteArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ExceptionTicket.
     * @param {ExceptionTicketUpdateArgs} args - Arguments to update one ExceptionTicket.
     * @example
     * // Update one ExceptionTicket
     * const exceptionTicket = await prisma.exceptionTicket.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExceptionTicketUpdateArgs>(args: SelectSubset<T, ExceptionTicketUpdateArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ExceptionTickets.
     * @param {ExceptionTicketDeleteManyArgs} args - Arguments to filter ExceptionTickets to delete.
     * @example
     * // Delete a few ExceptionTickets
     * const { count } = await prisma.exceptionTicket.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExceptionTicketDeleteManyArgs>(args?: SelectSubset<T, ExceptionTicketDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ExceptionTickets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExceptionTicketUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ExceptionTickets
     * const exceptionTicket = await prisma.exceptionTicket.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExceptionTicketUpdateManyArgs>(args: SelectSubset<T, ExceptionTicketUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ExceptionTicket.
     * @param {ExceptionTicketUpsertArgs} args - Arguments to update or create a ExceptionTicket.
     * @example
     * // Update or create a ExceptionTicket
     * const exceptionTicket = await prisma.exceptionTicket.upsert({
     *   create: {
     *     // ... data to create a ExceptionTicket
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ExceptionTicket we want to update
     *   }
     * })
     */
    upsert<T extends ExceptionTicketUpsertArgs>(args: SelectSubset<T, ExceptionTicketUpsertArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ExceptionTickets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExceptionTicketCountArgs} args - Arguments to filter ExceptionTickets to count.
     * @example
     * // Count the number of ExceptionTickets
     * const count = await prisma.exceptionTicket.count({
     *   where: {
     *     // ... the filter for the ExceptionTickets we want to count
     *   }
     * })
    **/
    count<T extends ExceptionTicketCountArgs>(
      args?: Subset<T, ExceptionTicketCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExceptionTicketCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ExceptionTicket.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExceptionTicketAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExceptionTicketAggregateArgs>(args: Subset<T, ExceptionTicketAggregateArgs>): Prisma.PrismaPromise<GetExceptionTicketAggregateType<T>>

    /**
     * Group by ExceptionTicket.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExceptionTicketGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExceptionTicketGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExceptionTicketGroupByArgs['orderBy'] }
        : { orderBy?: ExceptionTicketGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExceptionTicketGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExceptionTicketGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ExceptionTicket model
   */
  readonly fields: ExceptionTicketFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ExceptionTicket.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExceptionTicketClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    waybill<T extends WaybillSnapshotDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WaybillSnapshotDefaultArgs<ExtArgs>>): Prisma__WaybillSnapshotClient<$Result.GetResult<Prisma.$WaybillSnapshotPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    scanRecords<T extends ExceptionTicket$scanRecordsArgs<ExtArgs> = {}>(args?: Subset<T, ExceptionTicket$scanRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ScanRecordPayload<ExtArgs>, T, "findMany"> | Null>
    approvals<T extends ExceptionTicket$approvalsArgs<ExtArgs> = {}>(args?: Subset<T, ExceptionTicket$approvalsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "findMany"> | Null>
    payouts<T extends ExceptionTicket$payoutsArgs<ExtArgs> = {}>(args?: Subset<T, ExceptionTicket$payoutsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findMany"> | Null>
    inventoryLogs<T extends ExceptionTicket$inventoryLogsArgs<ExtArgs> = {}>(args?: Subset<T, ExceptionTicket$inventoryLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ExceptionTicket model
   */ 
  interface ExceptionTicketFieldRefs {
    readonly id: FieldRef<"ExceptionTicket", 'String'>
    readonly waybillId: FieldRef<"ExceptionTicket", 'String'>
    readonly source: FieldRef<"ExceptionTicket", 'String'>
    readonly type: FieldRef<"ExceptionTicket", 'String'>
    readonly status: FieldRef<"ExceptionTicket", 'String'>
    readonly submitter: FieldRef<"ExceptionTicket", 'String'>
    readonly submitTime: FieldRef<"ExceptionTicket", 'DateTime'>
    readonly resubmitCount: FieldRef<"ExceptionTicket", 'Int'>
    readonly version: FieldRef<"ExceptionTicket", 'Int'>
    readonly description: FieldRef<"ExceptionTicket", 'String'>
    readonly createdAt: FieldRef<"ExceptionTicket", 'DateTime'>
    readonly updatedAt: FieldRef<"ExceptionTicket", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ExceptionTicket findUnique
   */
  export type ExceptionTicketFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    /**
     * Filter, which ExceptionTicket to fetch.
     */
    where: ExceptionTicketWhereUniqueInput
  }

  /**
   * ExceptionTicket findUniqueOrThrow
   */
  export type ExceptionTicketFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    /**
     * Filter, which ExceptionTicket to fetch.
     */
    where: ExceptionTicketWhereUniqueInput
  }

  /**
   * ExceptionTicket findFirst
   */
  export type ExceptionTicketFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    /**
     * Filter, which ExceptionTicket to fetch.
     */
    where?: ExceptionTicketWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExceptionTickets to fetch.
     */
    orderBy?: ExceptionTicketOrderByWithRelationInput | ExceptionTicketOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExceptionTickets.
     */
    cursor?: ExceptionTicketWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExceptionTickets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExceptionTickets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExceptionTickets.
     */
    distinct?: ExceptionTicketScalarFieldEnum | ExceptionTicketScalarFieldEnum[]
  }

  /**
   * ExceptionTicket findFirstOrThrow
   */
  export type ExceptionTicketFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    /**
     * Filter, which ExceptionTicket to fetch.
     */
    where?: ExceptionTicketWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExceptionTickets to fetch.
     */
    orderBy?: ExceptionTicketOrderByWithRelationInput | ExceptionTicketOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ExceptionTickets.
     */
    cursor?: ExceptionTicketWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExceptionTickets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExceptionTickets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ExceptionTickets.
     */
    distinct?: ExceptionTicketScalarFieldEnum | ExceptionTicketScalarFieldEnum[]
  }

  /**
   * ExceptionTicket findMany
   */
  export type ExceptionTicketFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    /**
     * Filter, which ExceptionTickets to fetch.
     */
    where?: ExceptionTicketWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ExceptionTickets to fetch.
     */
    orderBy?: ExceptionTicketOrderByWithRelationInput | ExceptionTicketOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ExceptionTickets.
     */
    cursor?: ExceptionTicketWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ExceptionTickets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ExceptionTickets.
     */
    skip?: number
    distinct?: ExceptionTicketScalarFieldEnum | ExceptionTicketScalarFieldEnum[]
  }

  /**
   * ExceptionTicket create
   */
  export type ExceptionTicketCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    /**
     * The data needed to create a ExceptionTicket.
     */
    data: XOR<ExceptionTicketCreateInput, ExceptionTicketUncheckedCreateInput>
  }

  /**
   * ExceptionTicket createMany
   */
  export type ExceptionTicketCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ExceptionTickets.
     */
    data: ExceptionTicketCreateManyInput | ExceptionTicketCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ExceptionTicket createManyAndReturn
   */
  export type ExceptionTicketCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ExceptionTickets.
     */
    data: ExceptionTicketCreateManyInput | ExceptionTicketCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ExceptionTicket update
   */
  export type ExceptionTicketUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    /**
     * The data needed to update a ExceptionTicket.
     */
    data: XOR<ExceptionTicketUpdateInput, ExceptionTicketUncheckedUpdateInput>
    /**
     * Choose, which ExceptionTicket to update.
     */
    where: ExceptionTicketWhereUniqueInput
  }

  /**
   * ExceptionTicket updateMany
   */
  export type ExceptionTicketUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ExceptionTickets.
     */
    data: XOR<ExceptionTicketUpdateManyMutationInput, ExceptionTicketUncheckedUpdateManyInput>
    /**
     * Filter which ExceptionTickets to update
     */
    where?: ExceptionTicketWhereInput
  }

  /**
   * ExceptionTicket upsert
   */
  export type ExceptionTicketUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    /**
     * The filter to search for the ExceptionTicket to update in case it exists.
     */
    where: ExceptionTicketWhereUniqueInput
    /**
     * In case the ExceptionTicket found by the `where` argument doesn't exist, create a new ExceptionTicket with this data.
     */
    create: XOR<ExceptionTicketCreateInput, ExceptionTicketUncheckedCreateInput>
    /**
     * In case the ExceptionTicket was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExceptionTicketUpdateInput, ExceptionTicketUncheckedUpdateInput>
  }

  /**
   * ExceptionTicket delete
   */
  export type ExceptionTicketDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    /**
     * Filter which ExceptionTicket to delete.
     */
    where: ExceptionTicketWhereUniqueInput
  }

  /**
   * ExceptionTicket deleteMany
   */
  export type ExceptionTicketDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ExceptionTickets to delete
     */
    where?: ExceptionTicketWhereInput
  }

  /**
   * ExceptionTicket.scanRecords
   */
  export type ExceptionTicket$scanRecordsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ScanRecord
     */
    select?: ScanRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ScanRecordInclude<ExtArgs> | null
    where?: ScanRecordWhereInput
    orderBy?: ScanRecordOrderByWithRelationInput | ScanRecordOrderByWithRelationInput[]
    cursor?: ScanRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ScanRecordScalarFieldEnum | ScanRecordScalarFieldEnum[]
  }

  /**
   * ExceptionTicket.approvals
   */
  export type ExceptionTicket$approvalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    where?: ApprovalRecordWhereInput
    orderBy?: ApprovalRecordOrderByWithRelationInput | ApprovalRecordOrderByWithRelationInput[]
    cursor?: ApprovalRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ApprovalRecordScalarFieldEnum | ApprovalRecordScalarFieldEnum[]
  }

  /**
   * ExceptionTicket.payouts
   */
  export type ExceptionTicket$payoutsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    where?: PayoutRecordWhereInput
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    cursor?: PayoutRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PayoutRecordScalarFieldEnum | PayoutRecordScalarFieldEnum[]
  }

  /**
   * ExceptionTicket.inventoryLogs
   */
  export type ExceptionTicket$inventoryLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    where?: InventoryRecordWhereInput
    orderBy?: InventoryRecordOrderByWithRelationInput | InventoryRecordOrderByWithRelationInput[]
    cursor?: InventoryRecordWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InventoryRecordScalarFieldEnum | InventoryRecordScalarFieldEnum[]
  }

  /**
   * ExceptionTicket without action
   */
  export type ExceptionTicketDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
  }


  /**
   * Model ApprovalRecord
   */

  export type AggregateApprovalRecord = {
    _count: ApprovalRecordCountAggregateOutputType | null
    _avg: ApprovalRecordAvgAggregateOutputType | null
    _sum: ApprovalRecordSumAggregateOutputType | null
    _min: ApprovalRecordMinAggregateOutputType | null
    _max: ApprovalRecordMaxAggregateOutputType | null
  }

  export type ApprovalRecordAvgAggregateOutputType = {
    level: number | null
  }

  export type ApprovalRecordSumAggregateOutputType = {
    level: number | null
  }

  export type ApprovalRecordMinAggregateOutputType = {
    id: string | null
    ticketId: string | null
    approver: string | null
    level: number | null
    opinion: string | null
    result: string | null
    actionTime: Date | null
  }

  export type ApprovalRecordMaxAggregateOutputType = {
    id: string | null
    ticketId: string | null
    approver: string | null
    level: number | null
    opinion: string | null
    result: string | null
    actionTime: Date | null
  }

  export type ApprovalRecordCountAggregateOutputType = {
    id: number
    ticketId: number
    approver: number
    level: number
    opinion: number
    result: number
    actionTime: number
    _all: number
  }


  export type ApprovalRecordAvgAggregateInputType = {
    level?: true
  }

  export type ApprovalRecordSumAggregateInputType = {
    level?: true
  }

  export type ApprovalRecordMinAggregateInputType = {
    id?: true
    ticketId?: true
    approver?: true
    level?: true
    opinion?: true
    result?: true
    actionTime?: true
  }

  export type ApprovalRecordMaxAggregateInputType = {
    id?: true
    ticketId?: true
    approver?: true
    level?: true
    opinion?: true
    result?: true
    actionTime?: true
  }

  export type ApprovalRecordCountAggregateInputType = {
    id?: true
    ticketId?: true
    approver?: true
    level?: true
    opinion?: true
    result?: true
    actionTime?: true
    _all?: true
  }

  export type ApprovalRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ApprovalRecord to aggregate.
     */
    where?: ApprovalRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApprovalRecords to fetch.
     */
    orderBy?: ApprovalRecordOrderByWithRelationInput | ApprovalRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApprovalRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApprovalRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApprovalRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ApprovalRecords
    **/
    _count?: true | ApprovalRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ApprovalRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ApprovalRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApprovalRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApprovalRecordMaxAggregateInputType
  }

  export type GetApprovalRecordAggregateType<T extends ApprovalRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateApprovalRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApprovalRecord[P]>
      : GetScalarType<T[P], AggregateApprovalRecord[P]>
  }




  export type ApprovalRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApprovalRecordWhereInput
    orderBy?: ApprovalRecordOrderByWithAggregationInput | ApprovalRecordOrderByWithAggregationInput[]
    by: ApprovalRecordScalarFieldEnum[] | ApprovalRecordScalarFieldEnum
    having?: ApprovalRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApprovalRecordCountAggregateInputType | true
    _avg?: ApprovalRecordAvgAggregateInputType
    _sum?: ApprovalRecordSumAggregateInputType
    _min?: ApprovalRecordMinAggregateInputType
    _max?: ApprovalRecordMaxAggregateInputType
  }

  export type ApprovalRecordGroupByOutputType = {
    id: string
    ticketId: string
    approver: string
    level: number
    opinion: string | null
    result: string
    actionTime: Date
    _count: ApprovalRecordCountAggregateOutputType | null
    _avg: ApprovalRecordAvgAggregateOutputType | null
    _sum: ApprovalRecordSumAggregateOutputType | null
    _min: ApprovalRecordMinAggregateOutputType | null
    _max: ApprovalRecordMaxAggregateOutputType | null
  }

  type GetApprovalRecordGroupByPayload<T extends ApprovalRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApprovalRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApprovalRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApprovalRecordGroupByOutputType[P]>
            : GetScalarType<T[P], ApprovalRecordGroupByOutputType[P]>
        }
      >
    >


  export type ApprovalRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ticketId?: boolean
    approver?: boolean
    level?: boolean
    opinion?: boolean
    result?: boolean
    actionTime?: boolean
    ticket?: boolean | ExceptionTicketDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["approvalRecord"]>

  export type ApprovalRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ticketId?: boolean
    approver?: boolean
    level?: boolean
    opinion?: boolean
    result?: boolean
    actionTime?: boolean
    ticket?: boolean | ExceptionTicketDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["approvalRecord"]>

  export type ApprovalRecordSelectScalar = {
    id?: boolean
    ticketId?: boolean
    approver?: boolean
    level?: boolean
    opinion?: boolean
    result?: boolean
    actionTime?: boolean
  }

  export type ApprovalRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ticket?: boolean | ExceptionTicketDefaultArgs<ExtArgs>
  }
  export type ApprovalRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ticket?: boolean | ExceptionTicketDefaultArgs<ExtArgs>
  }

  export type $ApprovalRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ApprovalRecord"
    objects: {
      ticket: Prisma.$ExceptionTicketPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ticketId: string
      approver: string
      level: number
      opinion: string | null
      result: string
      actionTime: Date
    }, ExtArgs["result"]["approvalRecord"]>
    composites: {}
  }

  type ApprovalRecordGetPayload<S extends boolean | null | undefined | ApprovalRecordDefaultArgs> = $Result.GetResult<Prisma.$ApprovalRecordPayload, S>

  type ApprovalRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ApprovalRecordFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ApprovalRecordCountAggregateInputType | true
    }

  export interface ApprovalRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ApprovalRecord'], meta: { name: 'ApprovalRecord' } }
    /**
     * Find zero or one ApprovalRecord that matches the filter.
     * @param {ApprovalRecordFindUniqueArgs} args - Arguments to find a ApprovalRecord
     * @example
     * // Get one ApprovalRecord
     * const approvalRecord = await prisma.approvalRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApprovalRecordFindUniqueArgs>(args: SelectSubset<T, ApprovalRecordFindUniqueArgs<ExtArgs>>): Prisma__ApprovalRecordClient<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ApprovalRecord that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ApprovalRecordFindUniqueOrThrowArgs} args - Arguments to find a ApprovalRecord
     * @example
     * // Get one ApprovalRecord
     * const approvalRecord = await prisma.approvalRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApprovalRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, ApprovalRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApprovalRecordClient<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ApprovalRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalRecordFindFirstArgs} args - Arguments to find a ApprovalRecord
     * @example
     * // Get one ApprovalRecord
     * const approvalRecord = await prisma.approvalRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApprovalRecordFindFirstArgs>(args?: SelectSubset<T, ApprovalRecordFindFirstArgs<ExtArgs>>): Prisma__ApprovalRecordClient<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ApprovalRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalRecordFindFirstOrThrowArgs} args - Arguments to find a ApprovalRecord
     * @example
     * // Get one ApprovalRecord
     * const approvalRecord = await prisma.approvalRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApprovalRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, ApprovalRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApprovalRecordClient<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ApprovalRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ApprovalRecords
     * const approvalRecords = await prisma.approvalRecord.findMany()
     * 
     * // Get first 10 ApprovalRecords
     * const approvalRecords = await prisma.approvalRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const approvalRecordWithIdOnly = await prisma.approvalRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ApprovalRecordFindManyArgs>(args?: SelectSubset<T, ApprovalRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ApprovalRecord.
     * @param {ApprovalRecordCreateArgs} args - Arguments to create a ApprovalRecord.
     * @example
     * // Create one ApprovalRecord
     * const ApprovalRecord = await prisma.approvalRecord.create({
     *   data: {
     *     // ... data to create a ApprovalRecord
     *   }
     * })
     * 
     */
    create<T extends ApprovalRecordCreateArgs>(args: SelectSubset<T, ApprovalRecordCreateArgs<ExtArgs>>): Prisma__ApprovalRecordClient<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ApprovalRecords.
     * @param {ApprovalRecordCreateManyArgs} args - Arguments to create many ApprovalRecords.
     * @example
     * // Create many ApprovalRecords
     * const approvalRecord = await prisma.approvalRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApprovalRecordCreateManyArgs>(args?: SelectSubset<T, ApprovalRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ApprovalRecords and returns the data saved in the database.
     * @param {ApprovalRecordCreateManyAndReturnArgs} args - Arguments to create many ApprovalRecords.
     * @example
     * // Create many ApprovalRecords
     * const approvalRecord = await prisma.approvalRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ApprovalRecords and only return the `id`
     * const approvalRecordWithIdOnly = await prisma.approvalRecord.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApprovalRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, ApprovalRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ApprovalRecord.
     * @param {ApprovalRecordDeleteArgs} args - Arguments to delete one ApprovalRecord.
     * @example
     * // Delete one ApprovalRecord
     * const ApprovalRecord = await prisma.approvalRecord.delete({
     *   where: {
     *     // ... filter to delete one ApprovalRecord
     *   }
     * })
     * 
     */
    delete<T extends ApprovalRecordDeleteArgs>(args: SelectSubset<T, ApprovalRecordDeleteArgs<ExtArgs>>): Prisma__ApprovalRecordClient<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ApprovalRecord.
     * @param {ApprovalRecordUpdateArgs} args - Arguments to update one ApprovalRecord.
     * @example
     * // Update one ApprovalRecord
     * const approvalRecord = await prisma.approvalRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApprovalRecordUpdateArgs>(args: SelectSubset<T, ApprovalRecordUpdateArgs<ExtArgs>>): Prisma__ApprovalRecordClient<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ApprovalRecords.
     * @param {ApprovalRecordDeleteManyArgs} args - Arguments to filter ApprovalRecords to delete.
     * @example
     * // Delete a few ApprovalRecords
     * const { count } = await prisma.approvalRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApprovalRecordDeleteManyArgs>(args?: SelectSubset<T, ApprovalRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ApprovalRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ApprovalRecords
     * const approvalRecord = await prisma.approvalRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApprovalRecordUpdateManyArgs>(args: SelectSubset<T, ApprovalRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ApprovalRecord.
     * @param {ApprovalRecordUpsertArgs} args - Arguments to update or create a ApprovalRecord.
     * @example
     * // Update or create a ApprovalRecord
     * const approvalRecord = await prisma.approvalRecord.upsert({
     *   create: {
     *     // ... data to create a ApprovalRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ApprovalRecord we want to update
     *   }
     * })
     */
    upsert<T extends ApprovalRecordUpsertArgs>(args: SelectSubset<T, ApprovalRecordUpsertArgs<ExtArgs>>): Prisma__ApprovalRecordClient<$Result.GetResult<Prisma.$ApprovalRecordPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ApprovalRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalRecordCountArgs} args - Arguments to filter ApprovalRecords to count.
     * @example
     * // Count the number of ApprovalRecords
     * const count = await prisma.approvalRecord.count({
     *   where: {
     *     // ... the filter for the ApprovalRecords we want to count
     *   }
     * })
    **/
    count<T extends ApprovalRecordCountArgs>(
      args?: Subset<T, ApprovalRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApprovalRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ApprovalRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApprovalRecordAggregateArgs>(args: Subset<T, ApprovalRecordAggregateArgs>): Prisma.PrismaPromise<GetApprovalRecordAggregateType<T>>

    /**
     * Group by ApprovalRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ApprovalRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApprovalRecordGroupByArgs['orderBy'] }
        : { orderBy?: ApprovalRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ApprovalRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApprovalRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ApprovalRecord model
   */
  readonly fields: ApprovalRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ApprovalRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApprovalRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ticket<T extends ExceptionTicketDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExceptionTicketDefaultArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ApprovalRecord model
   */ 
  interface ApprovalRecordFieldRefs {
    readonly id: FieldRef<"ApprovalRecord", 'String'>
    readonly ticketId: FieldRef<"ApprovalRecord", 'String'>
    readonly approver: FieldRef<"ApprovalRecord", 'String'>
    readonly level: FieldRef<"ApprovalRecord", 'Int'>
    readonly opinion: FieldRef<"ApprovalRecord", 'String'>
    readonly result: FieldRef<"ApprovalRecord", 'String'>
    readonly actionTime: FieldRef<"ApprovalRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ApprovalRecord findUnique
   */
  export type ApprovalRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    /**
     * Filter, which ApprovalRecord to fetch.
     */
    where: ApprovalRecordWhereUniqueInput
  }

  /**
   * ApprovalRecord findUniqueOrThrow
   */
  export type ApprovalRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    /**
     * Filter, which ApprovalRecord to fetch.
     */
    where: ApprovalRecordWhereUniqueInput
  }

  /**
   * ApprovalRecord findFirst
   */
  export type ApprovalRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    /**
     * Filter, which ApprovalRecord to fetch.
     */
    where?: ApprovalRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApprovalRecords to fetch.
     */
    orderBy?: ApprovalRecordOrderByWithRelationInput | ApprovalRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ApprovalRecords.
     */
    cursor?: ApprovalRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApprovalRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApprovalRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ApprovalRecords.
     */
    distinct?: ApprovalRecordScalarFieldEnum | ApprovalRecordScalarFieldEnum[]
  }

  /**
   * ApprovalRecord findFirstOrThrow
   */
  export type ApprovalRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    /**
     * Filter, which ApprovalRecord to fetch.
     */
    where?: ApprovalRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApprovalRecords to fetch.
     */
    orderBy?: ApprovalRecordOrderByWithRelationInput | ApprovalRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ApprovalRecords.
     */
    cursor?: ApprovalRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApprovalRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApprovalRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ApprovalRecords.
     */
    distinct?: ApprovalRecordScalarFieldEnum | ApprovalRecordScalarFieldEnum[]
  }

  /**
   * ApprovalRecord findMany
   */
  export type ApprovalRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    /**
     * Filter, which ApprovalRecords to fetch.
     */
    where?: ApprovalRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApprovalRecords to fetch.
     */
    orderBy?: ApprovalRecordOrderByWithRelationInput | ApprovalRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ApprovalRecords.
     */
    cursor?: ApprovalRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApprovalRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApprovalRecords.
     */
    skip?: number
    distinct?: ApprovalRecordScalarFieldEnum | ApprovalRecordScalarFieldEnum[]
  }

  /**
   * ApprovalRecord create
   */
  export type ApprovalRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a ApprovalRecord.
     */
    data: XOR<ApprovalRecordCreateInput, ApprovalRecordUncheckedCreateInput>
  }

  /**
   * ApprovalRecord createMany
   */
  export type ApprovalRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ApprovalRecords.
     */
    data: ApprovalRecordCreateManyInput | ApprovalRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ApprovalRecord createManyAndReturn
   */
  export type ApprovalRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ApprovalRecords.
     */
    data: ApprovalRecordCreateManyInput | ApprovalRecordCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ApprovalRecord update
   */
  export type ApprovalRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a ApprovalRecord.
     */
    data: XOR<ApprovalRecordUpdateInput, ApprovalRecordUncheckedUpdateInput>
    /**
     * Choose, which ApprovalRecord to update.
     */
    where: ApprovalRecordWhereUniqueInput
  }

  /**
   * ApprovalRecord updateMany
   */
  export type ApprovalRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ApprovalRecords.
     */
    data: XOR<ApprovalRecordUpdateManyMutationInput, ApprovalRecordUncheckedUpdateManyInput>
    /**
     * Filter which ApprovalRecords to update
     */
    where?: ApprovalRecordWhereInput
  }

  /**
   * ApprovalRecord upsert
   */
  export type ApprovalRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the ApprovalRecord to update in case it exists.
     */
    where: ApprovalRecordWhereUniqueInput
    /**
     * In case the ApprovalRecord found by the `where` argument doesn't exist, create a new ApprovalRecord with this data.
     */
    create: XOR<ApprovalRecordCreateInput, ApprovalRecordUncheckedCreateInput>
    /**
     * In case the ApprovalRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApprovalRecordUpdateInput, ApprovalRecordUncheckedUpdateInput>
  }

  /**
   * ApprovalRecord delete
   */
  export type ApprovalRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
    /**
     * Filter which ApprovalRecord to delete.
     */
    where: ApprovalRecordWhereUniqueInput
  }

  /**
   * ApprovalRecord deleteMany
   */
  export type ApprovalRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ApprovalRecords to delete
     */
    where?: ApprovalRecordWhereInput
  }

  /**
   * ApprovalRecord without action
   */
  export type ApprovalRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalRecord
     */
    select?: ApprovalRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ApprovalRecordInclude<ExtArgs> | null
  }


  /**
   * Model PayoutRecord
   */

  export type AggregatePayoutRecord = {
    _count: PayoutRecordCountAggregateOutputType | null
    _avg: PayoutRecordAvgAggregateOutputType | null
    _sum: PayoutRecordSumAggregateOutputType | null
    _min: PayoutRecordMinAggregateOutputType | null
    _max: PayoutRecordMaxAggregateOutputType | null
  }

  export type PayoutRecordAvgAggregateOutputType = {
    amount: Decimal | null
  }

  export type PayoutRecordSumAggregateOutputType = {
    amount: Decimal | null
  }

  export type PayoutRecordMinAggregateOutputType = {
    id: string | null
    ticketId: string | null
    direction: string | null
    amount: Decimal | null
    status: string | null
    accountingMethod: string | null
    createdAt: Date | null
  }

  export type PayoutRecordMaxAggregateOutputType = {
    id: string | null
    ticketId: string | null
    direction: string | null
    amount: Decimal | null
    status: string | null
    accountingMethod: string | null
    createdAt: Date | null
  }

  export type PayoutRecordCountAggregateOutputType = {
    id: number
    ticketId: number
    direction: number
    amount: number
    status: number
    accountingMethod: number
    createdAt: number
    _all: number
  }


  export type PayoutRecordAvgAggregateInputType = {
    amount?: true
  }

  export type PayoutRecordSumAggregateInputType = {
    amount?: true
  }

  export type PayoutRecordMinAggregateInputType = {
    id?: true
    ticketId?: true
    direction?: true
    amount?: true
    status?: true
    accountingMethod?: true
    createdAt?: true
  }

  export type PayoutRecordMaxAggregateInputType = {
    id?: true
    ticketId?: true
    direction?: true
    amount?: true
    status?: true
    accountingMethod?: true
    createdAt?: true
  }

  export type PayoutRecordCountAggregateInputType = {
    id?: true
    ticketId?: true
    direction?: true
    amount?: true
    status?: true
    accountingMethod?: true
    createdAt?: true
    _all?: true
  }

  export type PayoutRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PayoutRecord to aggregate.
     */
    where?: PayoutRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PayoutRecords to fetch.
     */
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PayoutRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PayoutRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PayoutRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PayoutRecords
    **/
    _count?: true | PayoutRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PayoutRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PayoutRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PayoutRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PayoutRecordMaxAggregateInputType
  }

  export type GetPayoutRecordAggregateType<T extends PayoutRecordAggregateArgs> = {
        [P in keyof T & keyof AggregatePayoutRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePayoutRecord[P]>
      : GetScalarType<T[P], AggregatePayoutRecord[P]>
  }




  export type PayoutRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PayoutRecordWhereInput
    orderBy?: PayoutRecordOrderByWithAggregationInput | PayoutRecordOrderByWithAggregationInput[]
    by: PayoutRecordScalarFieldEnum[] | PayoutRecordScalarFieldEnum
    having?: PayoutRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PayoutRecordCountAggregateInputType | true
    _avg?: PayoutRecordAvgAggregateInputType
    _sum?: PayoutRecordSumAggregateInputType
    _min?: PayoutRecordMinAggregateInputType
    _max?: PayoutRecordMaxAggregateInputType
  }

  export type PayoutRecordGroupByOutputType = {
    id: string
    ticketId: string
    direction: string
    amount: Decimal
    status: string
    accountingMethod: string | null
    createdAt: Date
    _count: PayoutRecordCountAggregateOutputType | null
    _avg: PayoutRecordAvgAggregateOutputType | null
    _sum: PayoutRecordSumAggregateOutputType | null
    _min: PayoutRecordMinAggregateOutputType | null
    _max: PayoutRecordMaxAggregateOutputType | null
  }

  type GetPayoutRecordGroupByPayload<T extends PayoutRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PayoutRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PayoutRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PayoutRecordGroupByOutputType[P]>
            : GetScalarType<T[P], PayoutRecordGroupByOutputType[P]>
        }
      >
    >


  export type PayoutRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ticketId?: boolean
    direction?: boolean
    amount?: boolean
    status?: boolean
    accountingMethod?: boolean
    createdAt?: boolean
    ticket?: boolean | ExceptionTicketDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payoutRecord"]>

  export type PayoutRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ticketId?: boolean
    direction?: boolean
    amount?: boolean
    status?: boolean
    accountingMethod?: boolean
    createdAt?: boolean
    ticket?: boolean | ExceptionTicketDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payoutRecord"]>

  export type PayoutRecordSelectScalar = {
    id?: boolean
    ticketId?: boolean
    direction?: boolean
    amount?: boolean
    status?: boolean
    accountingMethod?: boolean
    createdAt?: boolean
  }

  export type PayoutRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ticket?: boolean | ExceptionTicketDefaultArgs<ExtArgs>
  }
  export type PayoutRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ticket?: boolean | ExceptionTicketDefaultArgs<ExtArgs>
  }

  export type $PayoutRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PayoutRecord"
    objects: {
      ticket: Prisma.$ExceptionTicketPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ticketId: string
      direction: string
      amount: Prisma.Decimal
      status: string
      accountingMethod: string | null
      createdAt: Date
    }, ExtArgs["result"]["payoutRecord"]>
    composites: {}
  }

  type PayoutRecordGetPayload<S extends boolean | null | undefined | PayoutRecordDefaultArgs> = $Result.GetResult<Prisma.$PayoutRecordPayload, S>

  type PayoutRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PayoutRecordFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PayoutRecordCountAggregateInputType | true
    }

  export interface PayoutRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PayoutRecord'], meta: { name: 'PayoutRecord' } }
    /**
     * Find zero or one PayoutRecord that matches the filter.
     * @param {PayoutRecordFindUniqueArgs} args - Arguments to find a PayoutRecord
     * @example
     * // Get one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PayoutRecordFindUniqueArgs>(args: SelectSubset<T, PayoutRecordFindUniqueArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PayoutRecord that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PayoutRecordFindUniqueOrThrowArgs} args - Arguments to find a PayoutRecord
     * @example
     * // Get one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PayoutRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, PayoutRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PayoutRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordFindFirstArgs} args - Arguments to find a PayoutRecord
     * @example
     * // Get one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PayoutRecordFindFirstArgs>(args?: SelectSubset<T, PayoutRecordFindFirstArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PayoutRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordFindFirstOrThrowArgs} args - Arguments to find a PayoutRecord
     * @example
     * // Get one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PayoutRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, PayoutRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PayoutRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PayoutRecords
     * const payoutRecords = await prisma.payoutRecord.findMany()
     * 
     * // Get first 10 PayoutRecords
     * const payoutRecords = await prisma.payoutRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const payoutRecordWithIdOnly = await prisma.payoutRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PayoutRecordFindManyArgs>(args?: SelectSubset<T, PayoutRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PayoutRecord.
     * @param {PayoutRecordCreateArgs} args - Arguments to create a PayoutRecord.
     * @example
     * // Create one PayoutRecord
     * const PayoutRecord = await prisma.payoutRecord.create({
     *   data: {
     *     // ... data to create a PayoutRecord
     *   }
     * })
     * 
     */
    create<T extends PayoutRecordCreateArgs>(args: SelectSubset<T, PayoutRecordCreateArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PayoutRecords.
     * @param {PayoutRecordCreateManyArgs} args - Arguments to create many PayoutRecords.
     * @example
     * // Create many PayoutRecords
     * const payoutRecord = await prisma.payoutRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PayoutRecordCreateManyArgs>(args?: SelectSubset<T, PayoutRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PayoutRecords and returns the data saved in the database.
     * @param {PayoutRecordCreateManyAndReturnArgs} args - Arguments to create many PayoutRecords.
     * @example
     * // Create many PayoutRecords
     * const payoutRecord = await prisma.payoutRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PayoutRecords and only return the `id`
     * const payoutRecordWithIdOnly = await prisma.payoutRecord.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PayoutRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, PayoutRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PayoutRecord.
     * @param {PayoutRecordDeleteArgs} args - Arguments to delete one PayoutRecord.
     * @example
     * // Delete one PayoutRecord
     * const PayoutRecord = await prisma.payoutRecord.delete({
     *   where: {
     *     // ... filter to delete one PayoutRecord
     *   }
     * })
     * 
     */
    delete<T extends PayoutRecordDeleteArgs>(args: SelectSubset<T, PayoutRecordDeleteArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PayoutRecord.
     * @param {PayoutRecordUpdateArgs} args - Arguments to update one PayoutRecord.
     * @example
     * // Update one PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PayoutRecordUpdateArgs>(args: SelectSubset<T, PayoutRecordUpdateArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PayoutRecords.
     * @param {PayoutRecordDeleteManyArgs} args - Arguments to filter PayoutRecords to delete.
     * @example
     * // Delete a few PayoutRecords
     * const { count } = await prisma.payoutRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PayoutRecordDeleteManyArgs>(args?: SelectSubset<T, PayoutRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PayoutRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PayoutRecords
     * const payoutRecord = await prisma.payoutRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PayoutRecordUpdateManyArgs>(args: SelectSubset<T, PayoutRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PayoutRecord.
     * @param {PayoutRecordUpsertArgs} args - Arguments to update or create a PayoutRecord.
     * @example
     * // Update or create a PayoutRecord
     * const payoutRecord = await prisma.payoutRecord.upsert({
     *   create: {
     *     // ... data to create a PayoutRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PayoutRecord we want to update
     *   }
     * })
     */
    upsert<T extends PayoutRecordUpsertArgs>(args: SelectSubset<T, PayoutRecordUpsertArgs<ExtArgs>>): Prisma__PayoutRecordClient<$Result.GetResult<Prisma.$PayoutRecordPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PayoutRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordCountArgs} args - Arguments to filter PayoutRecords to count.
     * @example
     * // Count the number of PayoutRecords
     * const count = await prisma.payoutRecord.count({
     *   where: {
     *     // ... the filter for the PayoutRecords we want to count
     *   }
     * })
    **/
    count<T extends PayoutRecordCountArgs>(
      args?: Subset<T, PayoutRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PayoutRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PayoutRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PayoutRecordAggregateArgs>(args: Subset<T, PayoutRecordAggregateArgs>): Prisma.PrismaPromise<GetPayoutRecordAggregateType<T>>

    /**
     * Group by PayoutRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PayoutRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PayoutRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PayoutRecordGroupByArgs['orderBy'] }
        : { orderBy?: PayoutRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PayoutRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayoutRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PayoutRecord model
   */
  readonly fields: PayoutRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PayoutRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PayoutRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ticket<T extends ExceptionTicketDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ExceptionTicketDefaultArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PayoutRecord model
   */ 
  interface PayoutRecordFieldRefs {
    readonly id: FieldRef<"PayoutRecord", 'String'>
    readonly ticketId: FieldRef<"PayoutRecord", 'String'>
    readonly direction: FieldRef<"PayoutRecord", 'String'>
    readonly amount: FieldRef<"PayoutRecord", 'Decimal'>
    readonly status: FieldRef<"PayoutRecord", 'String'>
    readonly accountingMethod: FieldRef<"PayoutRecord", 'String'>
    readonly createdAt: FieldRef<"PayoutRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PayoutRecord findUnique
   */
  export type PayoutRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecord to fetch.
     */
    where: PayoutRecordWhereUniqueInput
  }

  /**
   * PayoutRecord findUniqueOrThrow
   */
  export type PayoutRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecord to fetch.
     */
    where: PayoutRecordWhereUniqueInput
  }

  /**
   * PayoutRecord findFirst
   */
  export type PayoutRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecord to fetch.
     */
    where?: PayoutRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PayoutRecords to fetch.
     */
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PayoutRecords.
     */
    cursor?: PayoutRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PayoutRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PayoutRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PayoutRecords.
     */
    distinct?: PayoutRecordScalarFieldEnum | PayoutRecordScalarFieldEnum[]
  }

  /**
   * PayoutRecord findFirstOrThrow
   */
  export type PayoutRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecord to fetch.
     */
    where?: PayoutRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PayoutRecords to fetch.
     */
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PayoutRecords.
     */
    cursor?: PayoutRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PayoutRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PayoutRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PayoutRecords.
     */
    distinct?: PayoutRecordScalarFieldEnum | PayoutRecordScalarFieldEnum[]
  }

  /**
   * PayoutRecord findMany
   */
  export type PayoutRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter, which PayoutRecords to fetch.
     */
    where?: PayoutRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PayoutRecords to fetch.
     */
    orderBy?: PayoutRecordOrderByWithRelationInput | PayoutRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PayoutRecords.
     */
    cursor?: PayoutRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PayoutRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PayoutRecords.
     */
    skip?: number
    distinct?: PayoutRecordScalarFieldEnum | PayoutRecordScalarFieldEnum[]
  }

  /**
   * PayoutRecord create
   */
  export type PayoutRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a PayoutRecord.
     */
    data: XOR<PayoutRecordCreateInput, PayoutRecordUncheckedCreateInput>
  }

  /**
   * PayoutRecord createMany
   */
  export type PayoutRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PayoutRecords.
     */
    data: PayoutRecordCreateManyInput | PayoutRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PayoutRecord createManyAndReturn
   */
  export type PayoutRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PayoutRecords.
     */
    data: PayoutRecordCreateManyInput | PayoutRecordCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PayoutRecord update
   */
  export type PayoutRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a PayoutRecord.
     */
    data: XOR<PayoutRecordUpdateInput, PayoutRecordUncheckedUpdateInput>
    /**
     * Choose, which PayoutRecord to update.
     */
    where: PayoutRecordWhereUniqueInput
  }

  /**
   * PayoutRecord updateMany
   */
  export type PayoutRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PayoutRecords.
     */
    data: XOR<PayoutRecordUpdateManyMutationInput, PayoutRecordUncheckedUpdateManyInput>
    /**
     * Filter which PayoutRecords to update
     */
    where?: PayoutRecordWhereInput
  }

  /**
   * PayoutRecord upsert
   */
  export type PayoutRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the PayoutRecord to update in case it exists.
     */
    where: PayoutRecordWhereUniqueInput
    /**
     * In case the PayoutRecord found by the `where` argument doesn't exist, create a new PayoutRecord with this data.
     */
    create: XOR<PayoutRecordCreateInput, PayoutRecordUncheckedCreateInput>
    /**
     * In case the PayoutRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PayoutRecordUpdateInput, PayoutRecordUncheckedUpdateInput>
  }

  /**
   * PayoutRecord delete
   */
  export type PayoutRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
    /**
     * Filter which PayoutRecord to delete.
     */
    where: PayoutRecordWhereUniqueInput
  }

  /**
   * PayoutRecord deleteMany
   */
  export type PayoutRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PayoutRecords to delete
     */
    where?: PayoutRecordWhereInput
  }

  /**
   * PayoutRecord without action
   */
  export type PayoutRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PayoutRecord
     */
    select?: PayoutRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PayoutRecordInclude<ExtArgs> | null
  }


  /**
   * Model InventoryRecord
   */

  export type AggregateInventoryRecord = {
    _count: InventoryRecordCountAggregateOutputType | null
    _avg: InventoryRecordAvgAggregateOutputType | null
    _sum: InventoryRecordSumAggregateOutputType | null
    _min: InventoryRecordMinAggregateOutputType | null
    _max: InventoryRecordMaxAggregateOutputType | null
  }

  export type InventoryRecordAvgAggregateOutputType = {
    changeQty: number | null
  }

  export type InventoryRecordSumAggregateOutputType = {
    changeQty: number | null
  }

  export type InventoryRecordMinAggregateOutputType = {
    id: string | null
    ticketId: string | null
    skuCode: string | null
    changeQty: number | null
    type: string | null
    createdAt: Date | null
  }

  export type InventoryRecordMaxAggregateOutputType = {
    id: string | null
    ticketId: string | null
    skuCode: string | null
    changeQty: number | null
    type: string | null
    createdAt: Date | null
  }

  export type InventoryRecordCountAggregateOutputType = {
    id: number
    ticketId: number
    skuCode: number
    changeQty: number
    type: number
    createdAt: number
    _all: number
  }


  export type InventoryRecordAvgAggregateInputType = {
    changeQty?: true
  }

  export type InventoryRecordSumAggregateInputType = {
    changeQty?: true
  }

  export type InventoryRecordMinAggregateInputType = {
    id?: true
    ticketId?: true
    skuCode?: true
    changeQty?: true
    type?: true
    createdAt?: true
  }

  export type InventoryRecordMaxAggregateInputType = {
    id?: true
    ticketId?: true
    skuCode?: true
    changeQty?: true
    type?: true
    createdAt?: true
  }

  export type InventoryRecordCountAggregateInputType = {
    id?: true
    ticketId?: true
    skuCode?: true
    changeQty?: true
    type?: true
    createdAt?: true
    _all?: true
  }

  export type InventoryRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryRecord to aggregate.
     */
    where?: InventoryRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryRecords to fetch.
     */
    orderBy?: InventoryRecordOrderByWithRelationInput | InventoryRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InventoryRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InventoryRecords
    **/
    _count?: true | InventoryRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InventoryRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InventoryRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InventoryRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InventoryRecordMaxAggregateInputType
  }

  export type GetInventoryRecordAggregateType<T extends InventoryRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateInventoryRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInventoryRecord[P]>
      : GetScalarType<T[P], AggregateInventoryRecord[P]>
  }




  export type InventoryRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryRecordWhereInput
    orderBy?: InventoryRecordOrderByWithAggregationInput | InventoryRecordOrderByWithAggregationInput[]
    by: InventoryRecordScalarFieldEnum[] | InventoryRecordScalarFieldEnum
    having?: InventoryRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InventoryRecordCountAggregateInputType | true
    _avg?: InventoryRecordAvgAggregateInputType
    _sum?: InventoryRecordSumAggregateInputType
    _min?: InventoryRecordMinAggregateInputType
    _max?: InventoryRecordMaxAggregateInputType
  }

  export type InventoryRecordGroupByOutputType = {
    id: string
    ticketId: string | null
    skuCode: string
    changeQty: number
    type: string
    createdAt: Date
    _count: InventoryRecordCountAggregateOutputType | null
    _avg: InventoryRecordAvgAggregateOutputType | null
    _sum: InventoryRecordSumAggregateOutputType | null
    _min: InventoryRecordMinAggregateOutputType | null
    _max: InventoryRecordMaxAggregateOutputType | null
  }

  type GetInventoryRecordGroupByPayload<T extends InventoryRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InventoryRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InventoryRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InventoryRecordGroupByOutputType[P]>
            : GetScalarType<T[P], InventoryRecordGroupByOutputType[P]>
        }
      >
    >


  export type InventoryRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ticketId?: boolean
    skuCode?: boolean
    changeQty?: boolean
    type?: boolean
    createdAt?: boolean
    ticket?: boolean | InventoryRecord$ticketArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryRecord"]>

  export type InventoryRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ticketId?: boolean
    skuCode?: boolean
    changeQty?: boolean
    type?: boolean
    createdAt?: boolean
    ticket?: boolean | InventoryRecord$ticketArgs<ExtArgs>
  }, ExtArgs["result"]["inventoryRecord"]>

  export type InventoryRecordSelectScalar = {
    id?: boolean
    ticketId?: boolean
    skuCode?: boolean
    changeQty?: boolean
    type?: boolean
    createdAt?: boolean
  }

  export type InventoryRecordInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ticket?: boolean | InventoryRecord$ticketArgs<ExtArgs>
  }
  export type InventoryRecordIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    ticket?: boolean | InventoryRecord$ticketArgs<ExtArgs>
  }

  export type $InventoryRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InventoryRecord"
    objects: {
      ticket: Prisma.$ExceptionTicketPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      ticketId: string | null
      skuCode: string
      changeQty: number
      type: string
      createdAt: Date
    }, ExtArgs["result"]["inventoryRecord"]>
    composites: {}
  }

  type InventoryRecordGetPayload<S extends boolean | null | undefined | InventoryRecordDefaultArgs> = $Result.GetResult<Prisma.$InventoryRecordPayload, S>

  type InventoryRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<InventoryRecordFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: InventoryRecordCountAggregateInputType | true
    }

  export interface InventoryRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InventoryRecord'], meta: { name: 'InventoryRecord' } }
    /**
     * Find zero or one InventoryRecord that matches the filter.
     * @param {InventoryRecordFindUniqueArgs} args - Arguments to find a InventoryRecord
     * @example
     * // Get one InventoryRecord
     * const inventoryRecord = await prisma.inventoryRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InventoryRecordFindUniqueArgs>(args: SelectSubset<T, InventoryRecordFindUniqueArgs<ExtArgs>>): Prisma__InventoryRecordClient<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one InventoryRecord that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {InventoryRecordFindUniqueOrThrowArgs} args - Arguments to find a InventoryRecord
     * @example
     * // Get one InventoryRecord
     * const inventoryRecord = await prisma.inventoryRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InventoryRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, InventoryRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InventoryRecordClient<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first InventoryRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryRecordFindFirstArgs} args - Arguments to find a InventoryRecord
     * @example
     * // Get one InventoryRecord
     * const inventoryRecord = await prisma.inventoryRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InventoryRecordFindFirstArgs>(args?: SelectSubset<T, InventoryRecordFindFirstArgs<ExtArgs>>): Prisma__InventoryRecordClient<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first InventoryRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryRecordFindFirstOrThrowArgs} args - Arguments to find a InventoryRecord
     * @example
     * // Get one InventoryRecord
     * const inventoryRecord = await prisma.inventoryRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InventoryRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, InventoryRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__InventoryRecordClient<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more InventoryRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InventoryRecords
     * const inventoryRecords = await prisma.inventoryRecord.findMany()
     * 
     * // Get first 10 InventoryRecords
     * const inventoryRecords = await prisma.inventoryRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inventoryRecordWithIdOnly = await prisma.inventoryRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InventoryRecordFindManyArgs>(args?: SelectSubset<T, InventoryRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a InventoryRecord.
     * @param {InventoryRecordCreateArgs} args - Arguments to create a InventoryRecord.
     * @example
     * // Create one InventoryRecord
     * const InventoryRecord = await prisma.inventoryRecord.create({
     *   data: {
     *     // ... data to create a InventoryRecord
     *   }
     * })
     * 
     */
    create<T extends InventoryRecordCreateArgs>(args: SelectSubset<T, InventoryRecordCreateArgs<ExtArgs>>): Prisma__InventoryRecordClient<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many InventoryRecords.
     * @param {InventoryRecordCreateManyArgs} args - Arguments to create many InventoryRecords.
     * @example
     * // Create many InventoryRecords
     * const inventoryRecord = await prisma.inventoryRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InventoryRecordCreateManyArgs>(args?: SelectSubset<T, InventoryRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InventoryRecords and returns the data saved in the database.
     * @param {InventoryRecordCreateManyAndReturnArgs} args - Arguments to create many InventoryRecords.
     * @example
     * // Create many InventoryRecords
     * const inventoryRecord = await prisma.inventoryRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InventoryRecords and only return the `id`
     * const inventoryRecordWithIdOnly = await prisma.inventoryRecord.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InventoryRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, InventoryRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a InventoryRecord.
     * @param {InventoryRecordDeleteArgs} args - Arguments to delete one InventoryRecord.
     * @example
     * // Delete one InventoryRecord
     * const InventoryRecord = await prisma.inventoryRecord.delete({
     *   where: {
     *     // ... filter to delete one InventoryRecord
     *   }
     * })
     * 
     */
    delete<T extends InventoryRecordDeleteArgs>(args: SelectSubset<T, InventoryRecordDeleteArgs<ExtArgs>>): Prisma__InventoryRecordClient<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one InventoryRecord.
     * @param {InventoryRecordUpdateArgs} args - Arguments to update one InventoryRecord.
     * @example
     * // Update one InventoryRecord
     * const inventoryRecord = await prisma.inventoryRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InventoryRecordUpdateArgs>(args: SelectSubset<T, InventoryRecordUpdateArgs<ExtArgs>>): Prisma__InventoryRecordClient<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more InventoryRecords.
     * @param {InventoryRecordDeleteManyArgs} args - Arguments to filter InventoryRecords to delete.
     * @example
     * // Delete a few InventoryRecords
     * const { count } = await prisma.inventoryRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InventoryRecordDeleteManyArgs>(args?: SelectSubset<T, InventoryRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InventoryRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InventoryRecords
     * const inventoryRecord = await prisma.inventoryRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InventoryRecordUpdateManyArgs>(args: SelectSubset<T, InventoryRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one InventoryRecord.
     * @param {InventoryRecordUpsertArgs} args - Arguments to update or create a InventoryRecord.
     * @example
     * // Update or create a InventoryRecord
     * const inventoryRecord = await prisma.inventoryRecord.upsert({
     *   create: {
     *     // ... data to create a InventoryRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InventoryRecord we want to update
     *   }
     * })
     */
    upsert<T extends InventoryRecordUpsertArgs>(args: SelectSubset<T, InventoryRecordUpsertArgs<ExtArgs>>): Prisma__InventoryRecordClient<$Result.GetResult<Prisma.$InventoryRecordPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of InventoryRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryRecordCountArgs} args - Arguments to filter InventoryRecords to count.
     * @example
     * // Count the number of InventoryRecords
     * const count = await prisma.inventoryRecord.count({
     *   where: {
     *     // ... the filter for the InventoryRecords we want to count
     *   }
     * })
    **/
    count<T extends InventoryRecordCountArgs>(
      args?: Subset<T, InventoryRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InventoryRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InventoryRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InventoryRecordAggregateArgs>(args: Subset<T, InventoryRecordAggregateArgs>): Prisma.PrismaPromise<GetInventoryRecordAggregateType<T>>

    /**
     * Group by InventoryRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InventoryRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InventoryRecordGroupByArgs['orderBy'] }
        : { orderBy?: InventoryRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InventoryRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInventoryRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InventoryRecord model
   */
  readonly fields: InventoryRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InventoryRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InventoryRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    ticket<T extends InventoryRecord$ticketArgs<ExtArgs> = {}>(args?: Subset<T, InventoryRecord$ticketArgs<ExtArgs>>): Prisma__ExceptionTicketClient<$Result.GetResult<Prisma.$ExceptionTicketPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InventoryRecord model
   */ 
  interface InventoryRecordFieldRefs {
    readonly id: FieldRef<"InventoryRecord", 'String'>
    readonly ticketId: FieldRef<"InventoryRecord", 'String'>
    readonly skuCode: FieldRef<"InventoryRecord", 'String'>
    readonly changeQty: FieldRef<"InventoryRecord", 'Int'>
    readonly type: FieldRef<"InventoryRecord", 'String'>
    readonly createdAt: FieldRef<"InventoryRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InventoryRecord findUnique
   */
  export type InventoryRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    /**
     * Filter, which InventoryRecord to fetch.
     */
    where: InventoryRecordWhereUniqueInput
  }

  /**
   * InventoryRecord findUniqueOrThrow
   */
  export type InventoryRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    /**
     * Filter, which InventoryRecord to fetch.
     */
    where: InventoryRecordWhereUniqueInput
  }

  /**
   * InventoryRecord findFirst
   */
  export type InventoryRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    /**
     * Filter, which InventoryRecord to fetch.
     */
    where?: InventoryRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryRecords to fetch.
     */
    orderBy?: InventoryRecordOrderByWithRelationInput | InventoryRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InventoryRecords.
     */
    cursor?: InventoryRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryRecords.
     */
    distinct?: InventoryRecordScalarFieldEnum | InventoryRecordScalarFieldEnum[]
  }

  /**
   * InventoryRecord findFirstOrThrow
   */
  export type InventoryRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    /**
     * Filter, which InventoryRecord to fetch.
     */
    where?: InventoryRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryRecords to fetch.
     */
    orderBy?: InventoryRecordOrderByWithRelationInput | InventoryRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InventoryRecords.
     */
    cursor?: InventoryRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryRecords.
     */
    distinct?: InventoryRecordScalarFieldEnum | InventoryRecordScalarFieldEnum[]
  }

  /**
   * InventoryRecord findMany
   */
  export type InventoryRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    /**
     * Filter, which InventoryRecords to fetch.
     */
    where?: InventoryRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryRecords to fetch.
     */
    orderBy?: InventoryRecordOrderByWithRelationInput | InventoryRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InventoryRecords.
     */
    cursor?: InventoryRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryRecords.
     */
    skip?: number
    distinct?: InventoryRecordScalarFieldEnum | InventoryRecordScalarFieldEnum[]
  }

  /**
   * InventoryRecord create
   */
  export type InventoryRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    /**
     * The data needed to create a InventoryRecord.
     */
    data: XOR<InventoryRecordCreateInput, InventoryRecordUncheckedCreateInput>
  }

  /**
   * InventoryRecord createMany
   */
  export type InventoryRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InventoryRecords.
     */
    data: InventoryRecordCreateManyInput | InventoryRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InventoryRecord createManyAndReturn
   */
  export type InventoryRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many InventoryRecords.
     */
    data: InventoryRecordCreateManyInput | InventoryRecordCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InventoryRecord update
   */
  export type InventoryRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    /**
     * The data needed to update a InventoryRecord.
     */
    data: XOR<InventoryRecordUpdateInput, InventoryRecordUncheckedUpdateInput>
    /**
     * Choose, which InventoryRecord to update.
     */
    where: InventoryRecordWhereUniqueInput
  }

  /**
   * InventoryRecord updateMany
   */
  export type InventoryRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InventoryRecords.
     */
    data: XOR<InventoryRecordUpdateManyMutationInput, InventoryRecordUncheckedUpdateManyInput>
    /**
     * Filter which InventoryRecords to update
     */
    where?: InventoryRecordWhereInput
  }

  /**
   * InventoryRecord upsert
   */
  export type InventoryRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    /**
     * The filter to search for the InventoryRecord to update in case it exists.
     */
    where: InventoryRecordWhereUniqueInput
    /**
     * In case the InventoryRecord found by the `where` argument doesn't exist, create a new InventoryRecord with this data.
     */
    create: XOR<InventoryRecordCreateInput, InventoryRecordUncheckedCreateInput>
    /**
     * In case the InventoryRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InventoryRecordUpdateInput, InventoryRecordUncheckedUpdateInput>
  }

  /**
   * InventoryRecord delete
   */
  export type InventoryRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
    /**
     * Filter which InventoryRecord to delete.
     */
    where: InventoryRecordWhereUniqueInput
  }

  /**
   * InventoryRecord deleteMany
   */
  export type InventoryRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryRecords to delete
     */
    where?: InventoryRecordWhereInput
  }

  /**
   * InventoryRecord.ticket
   */
  export type InventoryRecord$ticketArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ExceptionTicket
     */
    select?: ExceptionTicketSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExceptionTicketInclude<ExtArgs> | null
    where?: ExceptionTicketWhereInput
  }

  /**
   * InventoryRecord without action
   */
  export type InventoryRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryRecord
     */
    select?: InventoryRecordSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InventoryRecordInclude<ExtArgs> | null
  }


  /**
   * Model ApiSyncLog
   */

  export type AggregateApiSyncLog = {
    _count: ApiSyncLogCountAggregateOutputType | null
    _avg: ApiSyncLogAvgAggregateOutputType | null
    _sum: ApiSyncLogSumAggregateOutputType | null
    _min: ApiSyncLogMinAggregateOutputType | null
    _max: ApiSyncLogMaxAggregateOutputType | null
  }

  export type ApiSyncLogAvgAggregateOutputType = {
    latency: number | null
  }

  export type ApiSyncLogSumAggregateOutputType = {
    latency: number | null
  }

  export type ApiSyncLogMinAggregateOutputType = {
    id: string | null
    requestId: string | null
    apiName: string | null
    requestParams: string | null
    responseContent: string | null
    success: boolean | null
    latency: number | null
    createdAt: Date | null
  }

  export type ApiSyncLogMaxAggregateOutputType = {
    id: string | null
    requestId: string | null
    apiName: string | null
    requestParams: string | null
    responseContent: string | null
    success: boolean | null
    latency: number | null
    createdAt: Date | null
  }

  export type ApiSyncLogCountAggregateOutputType = {
    id: number
    requestId: number
    apiName: number
    requestParams: number
    responseContent: number
    success: number
    latency: number
    createdAt: number
    _all: number
  }


  export type ApiSyncLogAvgAggregateInputType = {
    latency?: true
  }

  export type ApiSyncLogSumAggregateInputType = {
    latency?: true
  }

  export type ApiSyncLogMinAggregateInputType = {
    id?: true
    requestId?: true
    apiName?: true
    requestParams?: true
    responseContent?: true
    success?: true
    latency?: true
    createdAt?: true
  }

  export type ApiSyncLogMaxAggregateInputType = {
    id?: true
    requestId?: true
    apiName?: true
    requestParams?: true
    responseContent?: true
    success?: true
    latency?: true
    createdAt?: true
  }

  export type ApiSyncLogCountAggregateInputType = {
    id?: true
    requestId?: true
    apiName?: true
    requestParams?: true
    responseContent?: true
    success?: true
    latency?: true
    createdAt?: true
    _all?: true
  }

  export type ApiSyncLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ApiSyncLog to aggregate.
     */
    where?: ApiSyncLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApiSyncLogs to fetch.
     */
    orderBy?: ApiSyncLogOrderByWithRelationInput | ApiSyncLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ApiSyncLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApiSyncLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApiSyncLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ApiSyncLogs
    **/
    _count?: true | ApiSyncLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ApiSyncLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ApiSyncLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApiSyncLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApiSyncLogMaxAggregateInputType
  }

  export type GetApiSyncLogAggregateType<T extends ApiSyncLogAggregateArgs> = {
        [P in keyof T & keyof AggregateApiSyncLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApiSyncLog[P]>
      : GetScalarType<T[P], AggregateApiSyncLog[P]>
  }




  export type ApiSyncLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ApiSyncLogWhereInput
    orderBy?: ApiSyncLogOrderByWithAggregationInput | ApiSyncLogOrderByWithAggregationInput[]
    by: ApiSyncLogScalarFieldEnum[] | ApiSyncLogScalarFieldEnum
    having?: ApiSyncLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApiSyncLogCountAggregateInputType | true
    _avg?: ApiSyncLogAvgAggregateInputType
    _sum?: ApiSyncLogSumAggregateInputType
    _min?: ApiSyncLogMinAggregateInputType
    _max?: ApiSyncLogMaxAggregateInputType
  }

  export type ApiSyncLogGroupByOutputType = {
    id: string
    requestId: string | null
    apiName: string
    requestParams: string
    responseContent: string
    success: boolean
    latency: number
    createdAt: Date
    _count: ApiSyncLogCountAggregateOutputType | null
    _avg: ApiSyncLogAvgAggregateOutputType | null
    _sum: ApiSyncLogSumAggregateOutputType | null
    _min: ApiSyncLogMinAggregateOutputType | null
    _max: ApiSyncLogMaxAggregateOutputType | null
  }

  type GetApiSyncLogGroupByPayload<T extends ApiSyncLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApiSyncLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApiSyncLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApiSyncLogGroupByOutputType[P]>
            : GetScalarType<T[P], ApiSyncLogGroupByOutputType[P]>
        }
      >
    >


  export type ApiSyncLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    requestId?: boolean
    apiName?: boolean
    requestParams?: boolean
    responseContent?: boolean
    success?: boolean
    latency?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["apiSyncLog"]>

  export type ApiSyncLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    requestId?: boolean
    apiName?: boolean
    requestParams?: boolean
    responseContent?: boolean
    success?: boolean
    latency?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["apiSyncLog"]>

  export type ApiSyncLogSelectScalar = {
    id?: boolean
    requestId?: boolean
    apiName?: boolean
    requestParams?: boolean
    responseContent?: boolean
    success?: boolean
    latency?: boolean
    createdAt?: boolean
  }


  export type $ApiSyncLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ApiSyncLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      requestId: string | null
      apiName: string
      requestParams: string
      responseContent: string
      success: boolean
      latency: number
      createdAt: Date
    }, ExtArgs["result"]["apiSyncLog"]>
    composites: {}
  }

  type ApiSyncLogGetPayload<S extends boolean | null | undefined | ApiSyncLogDefaultArgs> = $Result.GetResult<Prisma.$ApiSyncLogPayload, S>

  type ApiSyncLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ApiSyncLogFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ApiSyncLogCountAggregateInputType | true
    }

  export interface ApiSyncLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ApiSyncLog'], meta: { name: 'ApiSyncLog' } }
    /**
     * Find zero or one ApiSyncLog that matches the filter.
     * @param {ApiSyncLogFindUniqueArgs} args - Arguments to find a ApiSyncLog
     * @example
     * // Get one ApiSyncLog
     * const apiSyncLog = await prisma.apiSyncLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApiSyncLogFindUniqueArgs>(args: SelectSubset<T, ApiSyncLogFindUniqueArgs<ExtArgs>>): Prisma__ApiSyncLogClient<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ApiSyncLog that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ApiSyncLogFindUniqueOrThrowArgs} args - Arguments to find a ApiSyncLog
     * @example
     * // Get one ApiSyncLog
     * const apiSyncLog = await prisma.apiSyncLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApiSyncLogFindUniqueOrThrowArgs>(args: SelectSubset<T, ApiSyncLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ApiSyncLogClient<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ApiSyncLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApiSyncLogFindFirstArgs} args - Arguments to find a ApiSyncLog
     * @example
     * // Get one ApiSyncLog
     * const apiSyncLog = await prisma.apiSyncLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApiSyncLogFindFirstArgs>(args?: SelectSubset<T, ApiSyncLogFindFirstArgs<ExtArgs>>): Prisma__ApiSyncLogClient<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ApiSyncLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApiSyncLogFindFirstOrThrowArgs} args - Arguments to find a ApiSyncLog
     * @example
     * // Get one ApiSyncLog
     * const apiSyncLog = await prisma.apiSyncLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApiSyncLogFindFirstOrThrowArgs>(args?: SelectSubset<T, ApiSyncLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__ApiSyncLogClient<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ApiSyncLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApiSyncLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ApiSyncLogs
     * const apiSyncLogs = await prisma.apiSyncLog.findMany()
     * 
     * // Get first 10 ApiSyncLogs
     * const apiSyncLogs = await prisma.apiSyncLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const apiSyncLogWithIdOnly = await prisma.apiSyncLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ApiSyncLogFindManyArgs>(args?: SelectSubset<T, ApiSyncLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ApiSyncLog.
     * @param {ApiSyncLogCreateArgs} args - Arguments to create a ApiSyncLog.
     * @example
     * // Create one ApiSyncLog
     * const ApiSyncLog = await prisma.apiSyncLog.create({
     *   data: {
     *     // ... data to create a ApiSyncLog
     *   }
     * })
     * 
     */
    create<T extends ApiSyncLogCreateArgs>(args: SelectSubset<T, ApiSyncLogCreateArgs<ExtArgs>>): Prisma__ApiSyncLogClient<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ApiSyncLogs.
     * @param {ApiSyncLogCreateManyArgs} args - Arguments to create many ApiSyncLogs.
     * @example
     * // Create many ApiSyncLogs
     * const apiSyncLog = await prisma.apiSyncLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ApiSyncLogCreateManyArgs>(args?: SelectSubset<T, ApiSyncLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ApiSyncLogs and returns the data saved in the database.
     * @param {ApiSyncLogCreateManyAndReturnArgs} args - Arguments to create many ApiSyncLogs.
     * @example
     * // Create many ApiSyncLogs
     * const apiSyncLog = await prisma.apiSyncLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ApiSyncLogs and only return the `id`
     * const apiSyncLogWithIdOnly = await prisma.apiSyncLog.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ApiSyncLogCreateManyAndReturnArgs>(args?: SelectSubset<T, ApiSyncLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ApiSyncLog.
     * @param {ApiSyncLogDeleteArgs} args - Arguments to delete one ApiSyncLog.
     * @example
     * // Delete one ApiSyncLog
     * const ApiSyncLog = await prisma.apiSyncLog.delete({
     *   where: {
     *     // ... filter to delete one ApiSyncLog
     *   }
     * })
     * 
     */
    delete<T extends ApiSyncLogDeleteArgs>(args: SelectSubset<T, ApiSyncLogDeleteArgs<ExtArgs>>): Prisma__ApiSyncLogClient<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ApiSyncLog.
     * @param {ApiSyncLogUpdateArgs} args - Arguments to update one ApiSyncLog.
     * @example
     * // Update one ApiSyncLog
     * const apiSyncLog = await prisma.apiSyncLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ApiSyncLogUpdateArgs>(args: SelectSubset<T, ApiSyncLogUpdateArgs<ExtArgs>>): Prisma__ApiSyncLogClient<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ApiSyncLogs.
     * @param {ApiSyncLogDeleteManyArgs} args - Arguments to filter ApiSyncLogs to delete.
     * @example
     * // Delete a few ApiSyncLogs
     * const { count } = await prisma.apiSyncLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ApiSyncLogDeleteManyArgs>(args?: SelectSubset<T, ApiSyncLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ApiSyncLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApiSyncLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ApiSyncLogs
     * const apiSyncLog = await prisma.apiSyncLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ApiSyncLogUpdateManyArgs>(args: SelectSubset<T, ApiSyncLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ApiSyncLog.
     * @param {ApiSyncLogUpsertArgs} args - Arguments to update or create a ApiSyncLog.
     * @example
     * // Update or create a ApiSyncLog
     * const apiSyncLog = await prisma.apiSyncLog.upsert({
     *   create: {
     *     // ... data to create a ApiSyncLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ApiSyncLog we want to update
     *   }
     * })
     */
    upsert<T extends ApiSyncLogUpsertArgs>(args: SelectSubset<T, ApiSyncLogUpsertArgs<ExtArgs>>): Prisma__ApiSyncLogClient<$Result.GetResult<Prisma.$ApiSyncLogPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ApiSyncLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApiSyncLogCountArgs} args - Arguments to filter ApiSyncLogs to count.
     * @example
     * // Count the number of ApiSyncLogs
     * const count = await prisma.apiSyncLog.count({
     *   where: {
     *     // ... the filter for the ApiSyncLogs we want to count
     *   }
     * })
    **/
    count<T extends ApiSyncLogCountArgs>(
      args?: Subset<T, ApiSyncLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApiSyncLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ApiSyncLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApiSyncLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApiSyncLogAggregateArgs>(args: Subset<T, ApiSyncLogAggregateArgs>): Prisma.PrismaPromise<GetApiSyncLogAggregateType<T>>

    /**
     * Group by ApiSyncLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApiSyncLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ApiSyncLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ApiSyncLogGroupByArgs['orderBy'] }
        : { orderBy?: ApiSyncLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ApiSyncLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApiSyncLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ApiSyncLog model
   */
  readonly fields: ApiSyncLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ApiSyncLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ApiSyncLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ApiSyncLog model
   */ 
  interface ApiSyncLogFieldRefs {
    readonly id: FieldRef<"ApiSyncLog", 'String'>
    readonly requestId: FieldRef<"ApiSyncLog", 'String'>
    readonly apiName: FieldRef<"ApiSyncLog", 'String'>
    readonly requestParams: FieldRef<"ApiSyncLog", 'String'>
    readonly responseContent: FieldRef<"ApiSyncLog", 'String'>
    readonly success: FieldRef<"ApiSyncLog", 'Boolean'>
    readonly latency: FieldRef<"ApiSyncLog", 'Int'>
    readonly createdAt: FieldRef<"ApiSyncLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ApiSyncLog findUnique
   */
  export type ApiSyncLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
    /**
     * Filter, which ApiSyncLog to fetch.
     */
    where: ApiSyncLogWhereUniqueInput
  }

  /**
   * ApiSyncLog findUniqueOrThrow
   */
  export type ApiSyncLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
    /**
     * Filter, which ApiSyncLog to fetch.
     */
    where: ApiSyncLogWhereUniqueInput
  }

  /**
   * ApiSyncLog findFirst
   */
  export type ApiSyncLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
    /**
     * Filter, which ApiSyncLog to fetch.
     */
    where?: ApiSyncLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApiSyncLogs to fetch.
     */
    orderBy?: ApiSyncLogOrderByWithRelationInput | ApiSyncLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ApiSyncLogs.
     */
    cursor?: ApiSyncLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApiSyncLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApiSyncLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ApiSyncLogs.
     */
    distinct?: ApiSyncLogScalarFieldEnum | ApiSyncLogScalarFieldEnum[]
  }

  /**
   * ApiSyncLog findFirstOrThrow
   */
  export type ApiSyncLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
    /**
     * Filter, which ApiSyncLog to fetch.
     */
    where?: ApiSyncLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApiSyncLogs to fetch.
     */
    orderBy?: ApiSyncLogOrderByWithRelationInput | ApiSyncLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ApiSyncLogs.
     */
    cursor?: ApiSyncLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApiSyncLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApiSyncLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ApiSyncLogs.
     */
    distinct?: ApiSyncLogScalarFieldEnum | ApiSyncLogScalarFieldEnum[]
  }

  /**
   * ApiSyncLog findMany
   */
  export type ApiSyncLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
    /**
     * Filter, which ApiSyncLogs to fetch.
     */
    where?: ApiSyncLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ApiSyncLogs to fetch.
     */
    orderBy?: ApiSyncLogOrderByWithRelationInput | ApiSyncLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ApiSyncLogs.
     */
    cursor?: ApiSyncLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ApiSyncLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ApiSyncLogs.
     */
    skip?: number
    distinct?: ApiSyncLogScalarFieldEnum | ApiSyncLogScalarFieldEnum[]
  }

  /**
   * ApiSyncLog create
   */
  export type ApiSyncLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
    /**
     * The data needed to create a ApiSyncLog.
     */
    data: XOR<ApiSyncLogCreateInput, ApiSyncLogUncheckedCreateInput>
  }

  /**
   * ApiSyncLog createMany
   */
  export type ApiSyncLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ApiSyncLogs.
     */
    data: ApiSyncLogCreateManyInput | ApiSyncLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ApiSyncLog createManyAndReturn
   */
  export type ApiSyncLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ApiSyncLogs.
     */
    data: ApiSyncLogCreateManyInput | ApiSyncLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ApiSyncLog update
   */
  export type ApiSyncLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
    /**
     * The data needed to update a ApiSyncLog.
     */
    data: XOR<ApiSyncLogUpdateInput, ApiSyncLogUncheckedUpdateInput>
    /**
     * Choose, which ApiSyncLog to update.
     */
    where: ApiSyncLogWhereUniqueInput
  }

  /**
   * ApiSyncLog updateMany
   */
  export type ApiSyncLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ApiSyncLogs.
     */
    data: XOR<ApiSyncLogUpdateManyMutationInput, ApiSyncLogUncheckedUpdateManyInput>
    /**
     * Filter which ApiSyncLogs to update
     */
    where?: ApiSyncLogWhereInput
  }

  /**
   * ApiSyncLog upsert
   */
  export type ApiSyncLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
    /**
     * The filter to search for the ApiSyncLog to update in case it exists.
     */
    where: ApiSyncLogWhereUniqueInput
    /**
     * In case the ApiSyncLog found by the `where` argument doesn't exist, create a new ApiSyncLog with this data.
     */
    create: XOR<ApiSyncLogCreateInput, ApiSyncLogUncheckedCreateInput>
    /**
     * In case the ApiSyncLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ApiSyncLogUpdateInput, ApiSyncLogUncheckedUpdateInput>
  }

  /**
   * ApiSyncLog delete
   */
  export type ApiSyncLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
    /**
     * Filter which ApiSyncLog to delete.
     */
    where: ApiSyncLogWhereUniqueInput
  }

  /**
   * ApiSyncLog deleteMany
   */
  export type ApiSyncLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ApiSyncLogs to delete
     */
    where?: ApiSyncLogWhereInput
  }

  /**
   * ApiSyncLog without action
   */
  export type ApiSyncLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApiSyncLog
     */
    select?: ApiSyncLogSelect<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const WaybillScalarFieldEnum: {
    id: 'id',
    externalCode: 'externalCode',
    receiverStore: 'receiverStore',
    receiverName: 'receiverName',
    receiverPhone: 'receiverPhone',
    receiverAddress: 'receiverAddress',
    skuCode: 'skuCode',
    skuName: 'skuName',
    quantity: 'quantity',
    skuSpec: 'skuSpec',
    remark: 'remark',
    batchId: 'batchId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WaybillScalarFieldEnum = (typeof WaybillScalarFieldEnum)[keyof typeof WaybillScalarFieldEnum]


  export const MappingRuleScalarFieldEnum: {
    id: 'id',
    fingerprint: 'fingerprint',
    mappings: 'mappings',
    templateName: 'templateName',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MappingRuleScalarFieldEnum = (typeof MappingRuleScalarFieldEnum)[keyof typeof MappingRuleScalarFieldEnum]


  export const WaybillSnapshotScalarFieldEnum: {
    id: 'id',
    externalCode: 'externalCode',
    receiverStore: 'receiverStore',
    receiverName: 'receiverName',
    receiverPhone: 'receiverPhone',
    receiverAddress: 'receiverAddress',
    skuCode: 'skuCode',
    skuName: 'skuName',
    quantity: 'quantity',
    amount: 'amount',
    syncTime: 'syncTime'
  };

  export type WaybillSnapshotScalarFieldEnum = (typeof WaybillSnapshotScalarFieldEnum)[keyof typeof WaybillSnapshotScalarFieldEnum]


  export const ScanRecordScalarFieldEnum: {
    id: 'id',
    waybillId: 'waybillId',
    skuCode: 'skuCode',
    skuName: 'skuName',
    quantity: 'quantity',
    operator: 'operator',
    scanTime: 'scanTime',
    result: 'result',
    qcStatus: 'qcStatus',
    ruleId: 'ruleId',
    ticketId: 'ticketId',
    remark: 'remark'
  };

  export type ScanRecordScalarFieldEnum = (typeof ScanRecordScalarFieldEnum)[keyof typeof ScanRecordScalarFieldEnum]


  export const QcRuleScalarFieldEnum: {
    id: 'id',
    ruleName: 'ruleName',
    conditionType: 'conditionType',
    threshold: 'threshold',
    severity: 'severity',
    autoTicket: 'autoTicket',
    initApprovalLevel: 'initApprovalLevel',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type QcRuleScalarFieldEnum = (typeof QcRuleScalarFieldEnum)[keyof typeof QcRuleScalarFieldEnum]


  export const ExceptionTicketScalarFieldEnum: {
    id: 'id',
    waybillId: 'waybillId',
    source: 'source',
    type: 'type',
    status: 'status',
    submitter: 'submitter',
    submitTime: 'submitTime',
    resubmitCount: 'resubmitCount',
    version: 'version',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ExceptionTicketScalarFieldEnum = (typeof ExceptionTicketScalarFieldEnum)[keyof typeof ExceptionTicketScalarFieldEnum]


  export const ApprovalRecordScalarFieldEnum: {
    id: 'id',
    ticketId: 'ticketId',
    approver: 'approver',
    level: 'level',
    opinion: 'opinion',
    result: 'result',
    actionTime: 'actionTime'
  };

  export type ApprovalRecordScalarFieldEnum = (typeof ApprovalRecordScalarFieldEnum)[keyof typeof ApprovalRecordScalarFieldEnum]


  export const PayoutRecordScalarFieldEnum: {
    id: 'id',
    ticketId: 'ticketId',
    direction: 'direction',
    amount: 'amount',
    status: 'status',
    accountingMethod: 'accountingMethod',
    createdAt: 'createdAt'
  };

  export type PayoutRecordScalarFieldEnum = (typeof PayoutRecordScalarFieldEnum)[keyof typeof PayoutRecordScalarFieldEnum]


  export const InventoryRecordScalarFieldEnum: {
    id: 'id',
    ticketId: 'ticketId',
    skuCode: 'skuCode',
    changeQty: 'changeQty',
    type: 'type',
    createdAt: 'createdAt'
  };

  export type InventoryRecordScalarFieldEnum = (typeof InventoryRecordScalarFieldEnum)[keyof typeof InventoryRecordScalarFieldEnum]


  export const ApiSyncLogScalarFieldEnum: {
    id: 'id',
    requestId: 'requestId',
    apiName: 'apiName',
    requestParams: 'requestParams',
    responseContent: 'responseContent',
    success: 'success',
    latency: 'latency',
    createdAt: 'createdAt'
  };

  export type ApiSyncLogScalarFieldEnum = (typeof ApiSyncLogScalarFieldEnum)[keyof typeof ApiSyncLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type WaybillWhereInput = {
    AND?: WaybillWhereInput | WaybillWhereInput[]
    OR?: WaybillWhereInput[]
    NOT?: WaybillWhereInput | WaybillWhereInput[]
    id?: StringFilter<"Waybill"> | string
    externalCode?: StringNullableFilter<"Waybill"> | string | null
    receiverStore?: StringNullableFilter<"Waybill"> | string | null
    receiverName?: StringNullableFilter<"Waybill"> | string | null
    receiverPhone?: StringNullableFilter<"Waybill"> | string | null
    receiverAddress?: StringNullableFilter<"Waybill"> | string | null
    skuCode?: StringNullableFilter<"Waybill"> | string | null
    skuName?: StringNullableFilter<"Waybill"> | string | null
    quantity?: IntNullableFilter<"Waybill"> | number | null
    skuSpec?: StringNullableFilter<"Waybill"> | string | null
    remark?: StringNullableFilter<"Waybill"> | string | null
    batchId?: StringFilter<"Waybill"> | string
    createdAt?: DateTimeFilter<"Waybill"> | Date | string
    updatedAt?: DateTimeFilter<"Waybill"> | Date | string
  }

  export type WaybillOrderByWithRelationInput = {
    id?: SortOrder
    externalCode?: SortOrderInput | SortOrder
    receiverStore?: SortOrderInput | SortOrder
    receiverName?: SortOrderInput | SortOrder
    receiverPhone?: SortOrderInput | SortOrder
    receiverAddress?: SortOrderInput | SortOrder
    skuCode?: SortOrderInput | SortOrder
    skuName?: SortOrderInput | SortOrder
    quantity?: SortOrderInput | SortOrder
    skuSpec?: SortOrderInput | SortOrder
    remark?: SortOrderInput | SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaybillWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WaybillWhereInput | WaybillWhereInput[]
    OR?: WaybillWhereInput[]
    NOT?: WaybillWhereInput | WaybillWhereInput[]
    externalCode?: StringNullableFilter<"Waybill"> | string | null
    receiverStore?: StringNullableFilter<"Waybill"> | string | null
    receiverName?: StringNullableFilter<"Waybill"> | string | null
    receiverPhone?: StringNullableFilter<"Waybill"> | string | null
    receiverAddress?: StringNullableFilter<"Waybill"> | string | null
    skuCode?: StringNullableFilter<"Waybill"> | string | null
    skuName?: StringNullableFilter<"Waybill"> | string | null
    quantity?: IntNullableFilter<"Waybill"> | number | null
    skuSpec?: StringNullableFilter<"Waybill"> | string | null
    remark?: StringNullableFilter<"Waybill"> | string | null
    batchId?: StringFilter<"Waybill"> | string
    createdAt?: DateTimeFilter<"Waybill"> | Date | string
    updatedAt?: DateTimeFilter<"Waybill"> | Date | string
  }, "id">

  export type WaybillOrderByWithAggregationInput = {
    id?: SortOrder
    externalCode?: SortOrderInput | SortOrder
    receiverStore?: SortOrderInput | SortOrder
    receiverName?: SortOrderInput | SortOrder
    receiverPhone?: SortOrderInput | SortOrder
    receiverAddress?: SortOrderInput | SortOrder
    skuCode?: SortOrderInput | SortOrder
    skuName?: SortOrderInput | SortOrder
    quantity?: SortOrderInput | SortOrder
    skuSpec?: SortOrderInput | SortOrder
    remark?: SortOrderInput | SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WaybillCountOrderByAggregateInput
    _avg?: WaybillAvgOrderByAggregateInput
    _max?: WaybillMaxOrderByAggregateInput
    _min?: WaybillMinOrderByAggregateInput
    _sum?: WaybillSumOrderByAggregateInput
  }

  export type WaybillScalarWhereWithAggregatesInput = {
    AND?: WaybillScalarWhereWithAggregatesInput | WaybillScalarWhereWithAggregatesInput[]
    OR?: WaybillScalarWhereWithAggregatesInput[]
    NOT?: WaybillScalarWhereWithAggregatesInput | WaybillScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Waybill"> | string
    externalCode?: StringNullableWithAggregatesFilter<"Waybill"> | string | null
    receiverStore?: StringNullableWithAggregatesFilter<"Waybill"> | string | null
    receiverName?: StringNullableWithAggregatesFilter<"Waybill"> | string | null
    receiverPhone?: StringNullableWithAggregatesFilter<"Waybill"> | string | null
    receiverAddress?: StringNullableWithAggregatesFilter<"Waybill"> | string | null
    skuCode?: StringNullableWithAggregatesFilter<"Waybill"> | string | null
    skuName?: StringNullableWithAggregatesFilter<"Waybill"> | string | null
    quantity?: IntNullableWithAggregatesFilter<"Waybill"> | number | null
    skuSpec?: StringNullableWithAggregatesFilter<"Waybill"> | string | null
    remark?: StringNullableWithAggregatesFilter<"Waybill"> | string | null
    batchId?: StringWithAggregatesFilter<"Waybill"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Waybill"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Waybill"> | Date | string
  }

  export type MappingRuleWhereInput = {
    AND?: MappingRuleWhereInput | MappingRuleWhereInput[]
    OR?: MappingRuleWhereInput[]
    NOT?: MappingRuleWhereInput | MappingRuleWhereInput[]
    id?: StringFilter<"MappingRule"> | string
    fingerprint?: StringFilter<"MappingRule"> | string
    mappings?: StringFilter<"MappingRule"> | string
    templateName?: StringNullableFilter<"MappingRule"> | string | null
    createdAt?: DateTimeFilter<"MappingRule"> | Date | string
    updatedAt?: DateTimeFilter<"MappingRule"> | Date | string
  }

  export type MappingRuleOrderByWithRelationInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    mappings?: SortOrder
    templateName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MappingRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    fingerprint?: string
    AND?: MappingRuleWhereInput | MappingRuleWhereInput[]
    OR?: MappingRuleWhereInput[]
    NOT?: MappingRuleWhereInput | MappingRuleWhereInput[]
    mappings?: StringFilter<"MappingRule"> | string
    templateName?: StringNullableFilter<"MappingRule"> | string | null
    createdAt?: DateTimeFilter<"MappingRule"> | Date | string
    updatedAt?: DateTimeFilter<"MappingRule"> | Date | string
  }, "id" | "fingerprint">

  export type MappingRuleOrderByWithAggregationInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    mappings?: SortOrder
    templateName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MappingRuleCountOrderByAggregateInput
    _max?: MappingRuleMaxOrderByAggregateInput
    _min?: MappingRuleMinOrderByAggregateInput
  }

  export type MappingRuleScalarWhereWithAggregatesInput = {
    AND?: MappingRuleScalarWhereWithAggregatesInput | MappingRuleScalarWhereWithAggregatesInput[]
    OR?: MappingRuleScalarWhereWithAggregatesInput[]
    NOT?: MappingRuleScalarWhereWithAggregatesInput | MappingRuleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MappingRule"> | string
    fingerprint?: StringWithAggregatesFilter<"MappingRule"> | string
    mappings?: StringWithAggregatesFilter<"MappingRule"> | string
    templateName?: StringNullableWithAggregatesFilter<"MappingRule"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"MappingRule"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MappingRule"> | Date | string
  }

  export type WaybillSnapshotWhereInput = {
    AND?: WaybillSnapshotWhereInput | WaybillSnapshotWhereInput[]
    OR?: WaybillSnapshotWhereInput[]
    NOT?: WaybillSnapshotWhereInput | WaybillSnapshotWhereInput[]
    id?: StringFilter<"WaybillSnapshot"> | string
    externalCode?: StringNullableFilter<"WaybillSnapshot"> | string | null
    receiverStore?: StringNullableFilter<"WaybillSnapshot"> | string | null
    receiverName?: StringNullableFilter<"WaybillSnapshot"> | string | null
    receiverPhone?: StringNullableFilter<"WaybillSnapshot"> | string | null
    receiverAddress?: StringNullableFilter<"WaybillSnapshot"> | string | null
    skuCode?: StringNullableFilter<"WaybillSnapshot"> | string | null
    skuName?: StringNullableFilter<"WaybillSnapshot"> | string | null
    quantity?: IntNullableFilter<"WaybillSnapshot"> | number | null
    amount?: DecimalFilter<"WaybillSnapshot"> | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFilter<"WaybillSnapshot"> | Date | string
    tickets?: ExceptionTicketListRelationFilter
    scanRecords?: ScanRecordListRelationFilter
  }

  export type WaybillSnapshotOrderByWithRelationInput = {
    id?: SortOrder
    externalCode?: SortOrderInput | SortOrder
    receiverStore?: SortOrderInput | SortOrder
    receiverName?: SortOrderInput | SortOrder
    receiverPhone?: SortOrderInput | SortOrder
    receiverAddress?: SortOrderInput | SortOrder
    skuCode?: SortOrderInput | SortOrder
    skuName?: SortOrderInput | SortOrder
    quantity?: SortOrderInput | SortOrder
    amount?: SortOrder
    syncTime?: SortOrder
    tickets?: ExceptionTicketOrderByRelationAggregateInput
    scanRecords?: ScanRecordOrderByRelationAggregateInput
  }

  export type WaybillSnapshotWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WaybillSnapshotWhereInput | WaybillSnapshotWhereInput[]
    OR?: WaybillSnapshotWhereInput[]
    NOT?: WaybillSnapshotWhereInput | WaybillSnapshotWhereInput[]
    externalCode?: StringNullableFilter<"WaybillSnapshot"> | string | null
    receiverStore?: StringNullableFilter<"WaybillSnapshot"> | string | null
    receiverName?: StringNullableFilter<"WaybillSnapshot"> | string | null
    receiverPhone?: StringNullableFilter<"WaybillSnapshot"> | string | null
    receiverAddress?: StringNullableFilter<"WaybillSnapshot"> | string | null
    skuCode?: StringNullableFilter<"WaybillSnapshot"> | string | null
    skuName?: StringNullableFilter<"WaybillSnapshot"> | string | null
    quantity?: IntNullableFilter<"WaybillSnapshot"> | number | null
    amount?: DecimalFilter<"WaybillSnapshot"> | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFilter<"WaybillSnapshot"> | Date | string
    tickets?: ExceptionTicketListRelationFilter
    scanRecords?: ScanRecordListRelationFilter
  }, "id">

  export type WaybillSnapshotOrderByWithAggregationInput = {
    id?: SortOrder
    externalCode?: SortOrderInput | SortOrder
    receiverStore?: SortOrderInput | SortOrder
    receiverName?: SortOrderInput | SortOrder
    receiverPhone?: SortOrderInput | SortOrder
    receiverAddress?: SortOrderInput | SortOrder
    skuCode?: SortOrderInput | SortOrder
    skuName?: SortOrderInput | SortOrder
    quantity?: SortOrderInput | SortOrder
    amount?: SortOrder
    syncTime?: SortOrder
    _count?: WaybillSnapshotCountOrderByAggregateInput
    _avg?: WaybillSnapshotAvgOrderByAggregateInput
    _max?: WaybillSnapshotMaxOrderByAggregateInput
    _min?: WaybillSnapshotMinOrderByAggregateInput
    _sum?: WaybillSnapshotSumOrderByAggregateInput
  }

  export type WaybillSnapshotScalarWhereWithAggregatesInput = {
    AND?: WaybillSnapshotScalarWhereWithAggregatesInput | WaybillSnapshotScalarWhereWithAggregatesInput[]
    OR?: WaybillSnapshotScalarWhereWithAggregatesInput[]
    NOT?: WaybillSnapshotScalarWhereWithAggregatesInput | WaybillSnapshotScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WaybillSnapshot"> | string
    externalCode?: StringNullableWithAggregatesFilter<"WaybillSnapshot"> | string | null
    receiverStore?: StringNullableWithAggregatesFilter<"WaybillSnapshot"> | string | null
    receiverName?: StringNullableWithAggregatesFilter<"WaybillSnapshot"> | string | null
    receiverPhone?: StringNullableWithAggregatesFilter<"WaybillSnapshot"> | string | null
    receiverAddress?: StringNullableWithAggregatesFilter<"WaybillSnapshot"> | string | null
    skuCode?: StringNullableWithAggregatesFilter<"WaybillSnapshot"> | string | null
    skuName?: StringNullableWithAggregatesFilter<"WaybillSnapshot"> | string | null
    quantity?: IntNullableWithAggregatesFilter<"WaybillSnapshot"> | number | null
    amount?: DecimalWithAggregatesFilter<"WaybillSnapshot"> | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeWithAggregatesFilter<"WaybillSnapshot"> | Date | string
  }

  export type ScanRecordWhereInput = {
    AND?: ScanRecordWhereInput | ScanRecordWhereInput[]
    OR?: ScanRecordWhereInput[]
    NOT?: ScanRecordWhereInput | ScanRecordWhereInput[]
    id?: StringFilter<"ScanRecord"> | string
    waybillId?: StringFilter<"ScanRecord"> | string
    skuCode?: StringFilter<"ScanRecord"> | string
    skuName?: StringFilter<"ScanRecord"> | string
    quantity?: IntFilter<"ScanRecord"> | number
    operator?: StringFilter<"ScanRecord"> | string
    scanTime?: DateTimeFilter<"ScanRecord"> | Date | string
    result?: StringFilter<"ScanRecord"> | string
    qcStatus?: StringFilter<"ScanRecord"> | string
    ruleId?: StringNullableFilter<"ScanRecord"> | string | null
    ticketId?: StringNullableFilter<"ScanRecord"> | string | null
    remark?: StringNullableFilter<"ScanRecord"> | string | null
    waybill?: XOR<WaybillSnapshotRelationFilter, WaybillSnapshotWhereInput>
    ticket?: XOR<ExceptionTicketNullableRelationFilter, ExceptionTicketWhereInput> | null
    rule?: XOR<QcRuleNullableRelationFilter, QcRuleWhereInput> | null
  }

  export type ScanRecordOrderByWithRelationInput = {
    id?: SortOrder
    waybillId?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    operator?: SortOrder
    scanTime?: SortOrder
    result?: SortOrder
    qcStatus?: SortOrder
    ruleId?: SortOrderInput | SortOrder
    ticketId?: SortOrderInput | SortOrder
    remark?: SortOrderInput | SortOrder
    waybill?: WaybillSnapshotOrderByWithRelationInput
    ticket?: ExceptionTicketOrderByWithRelationInput
    rule?: QcRuleOrderByWithRelationInput
  }

  export type ScanRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ScanRecordWhereInput | ScanRecordWhereInput[]
    OR?: ScanRecordWhereInput[]
    NOT?: ScanRecordWhereInput | ScanRecordWhereInput[]
    waybillId?: StringFilter<"ScanRecord"> | string
    skuCode?: StringFilter<"ScanRecord"> | string
    skuName?: StringFilter<"ScanRecord"> | string
    quantity?: IntFilter<"ScanRecord"> | number
    operator?: StringFilter<"ScanRecord"> | string
    scanTime?: DateTimeFilter<"ScanRecord"> | Date | string
    result?: StringFilter<"ScanRecord"> | string
    qcStatus?: StringFilter<"ScanRecord"> | string
    ruleId?: StringNullableFilter<"ScanRecord"> | string | null
    ticketId?: StringNullableFilter<"ScanRecord"> | string | null
    remark?: StringNullableFilter<"ScanRecord"> | string | null
    waybill?: XOR<WaybillSnapshotRelationFilter, WaybillSnapshotWhereInput>
    ticket?: XOR<ExceptionTicketNullableRelationFilter, ExceptionTicketWhereInput> | null
    rule?: XOR<QcRuleNullableRelationFilter, QcRuleWhereInput> | null
  }, "id">

  export type ScanRecordOrderByWithAggregationInput = {
    id?: SortOrder
    waybillId?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    operator?: SortOrder
    scanTime?: SortOrder
    result?: SortOrder
    qcStatus?: SortOrder
    ruleId?: SortOrderInput | SortOrder
    ticketId?: SortOrderInput | SortOrder
    remark?: SortOrderInput | SortOrder
    _count?: ScanRecordCountOrderByAggregateInput
    _avg?: ScanRecordAvgOrderByAggregateInput
    _max?: ScanRecordMaxOrderByAggregateInput
    _min?: ScanRecordMinOrderByAggregateInput
    _sum?: ScanRecordSumOrderByAggregateInput
  }

  export type ScanRecordScalarWhereWithAggregatesInput = {
    AND?: ScanRecordScalarWhereWithAggregatesInput | ScanRecordScalarWhereWithAggregatesInput[]
    OR?: ScanRecordScalarWhereWithAggregatesInput[]
    NOT?: ScanRecordScalarWhereWithAggregatesInput | ScanRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ScanRecord"> | string
    waybillId?: StringWithAggregatesFilter<"ScanRecord"> | string
    skuCode?: StringWithAggregatesFilter<"ScanRecord"> | string
    skuName?: StringWithAggregatesFilter<"ScanRecord"> | string
    quantity?: IntWithAggregatesFilter<"ScanRecord"> | number
    operator?: StringWithAggregatesFilter<"ScanRecord"> | string
    scanTime?: DateTimeWithAggregatesFilter<"ScanRecord"> | Date | string
    result?: StringWithAggregatesFilter<"ScanRecord"> | string
    qcStatus?: StringWithAggregatesFilter<"ScanRecord"> | string
    ruleId?: StringNullableWithAggregatesFilter<"ScanRecord"> | string | null
    ticketId?: StringNullableWithAggregatesFilter<"ScanRecord"> | string | null
    remark?: StringNullableWithAggregatesFilter<"ScanRecord"> | string | null
  }

  export type QcRuleWhereInput = {
    AND?: QcRuleWhereInput | QcRuleWhereInput[]
    OR?: QcRuleWhereInput[]
    NOT?: QcRuleWhereInput | QcRuleWhereInput[]
    id?: StringFilter<"QcRule"> | string
    ruleName?: StringFilter<"QcRule"> | string
    conditionType?: StringFilter<"QcRule"> | string
    threshold?: StringFilter<"QcRule"> | string
    severity?: StringFilter<"QcRule"> | string
    autoTicket?: BoolFilter<"QcRule"> | boolean
    initApprovalLevel?: IntFilter<"QcRule"> | number
    createdAt?: DateTimeFilter<"QcRule"> | Date | string
    updatedAt?: DateTimeFilter<"QcRule"> | Date | string
    scanRecords?: ScanRecordListRelationFilter
  }

  export type QcRuleOrderByWithRelationInput = {
    id?: SortOrder
    ruleName?: SortOrder
    conditionType?: SortOrder
    threshold?: SortOrder
    severity?: SortOrder
    autoTicket?: SortOrder
    initApprovalLevel?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    scanRecords?: ScanRecordOrderByRelationAggregateInput
  }

  export type QcRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: QcRuleWhereInput | QcRuleWhereInput[]
    OR?: QcRuleWhereInput[]
    NOT?: QcRuleWhereInput | QcRuleWhereInput[]
    ruleName?: StringFilter<"QcRule"> | string
    conditionType?: StringFilter<"QcRule"> | string
    threshold?: StringFilter<"QcRule"> | string
    severity?: StringFilter<"QcRule"> | string
    autoTicket?: BoolFilter<"QcRule"> | boolean
    initApprovalLevel?: IntFilter<"QcRule"> | number
    createdAt?: DateTimeFilter<"QcRule"> | Date | string
    updatedAt?: DateTimeFilter<"QcRule"> | Date | string
    scanRecords?: ScanRecordListRelationFilter
  }, "id">

  export type QcRuleOrderByWithAggregationInput = {
    id?: SortOrder
    ruleName?: SortOrder
    conditionType?: SortOrder
    threshold?: SortOrder
    severity?: SortOrder
    autoTicket?: SortOrder
    initApprovalLevel?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: QcRuleCountOrderByAggregateInput
    _avg?: QcRuleAvgOrderByAggregateInput
    _max?: QcRuleMaxOrderByAggregateInput
    _min?: QcRuleMinOrderByAggregateInput
    _sum?: QcRuleSumOrderByAggregateInput
  }

  export type QcRuleScalarWhereWithAggregatesInput = {
    AND?: QcRuleScalarWhereWithAggregatesInput | QcRuleScalarWhereWithAggregatesInput[]
    OR?: QcRuleScalarWhereWithAggregatesInput[]
    NOT?: QcRuleScalarWhereWithAggregatesInput | QcRuleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"QcRule"> | string
    ruleName?: StringWithAggregatesFilter<"QcRule"> | string
    conditionType?: StringWithAggregatesFilter<"QcRule"> | string
    threshold?: StringWithAggregatesFilter<"QcRule"> | string
    severity?: StringWithAggregatesFilter<"QcRule"> | string
    autoTicket?: BoolWithAggregatesFilter<"QcRule"> | boolean
    initApprovalLevel?: IntWithAggregatesFilter<"QcRule"> | number
    createdAt?: DateTimeWithAggregatesFilter<"QcRule"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"QcRule"> | Date | string
  }

  export type ExceptionTicketWhereInput = {
    AND?: ExceptionTicketWhereInput | ExceptionTicketWhereInput[]
    OR?: ExceptionTicketWhereInput[]
    NOT?: ExceptionTicketWhereInput | ExceptionTicketWhereInput[]
    id?: StringFilter<"ExceptionTicket"> | string
    waybillId?: StringFilter<"ExceptionTicket"> | string
    source?: StringFilter<"ExceptionTicket"> | string
    type?: StringFilter<"ExceptionTicket"> | string
    status?: StringFilter<"ExceptionTicket"> | string
    submitter?: StringFilter<"ExceptionTicket"> | string
    submitTime?: DateTimeFilter<"ExceptionTicket"> | Date | string
    resubmitCount?: IntFilter<"ExceptionTicket"> | number
    version?: IntFilter<"ExceptionTicket"> | number
    description?: StringNullableFilter<"ExceptionTicket"> | string | null
    createdAt?: DateTimeFilter<"ExceptionTicket"> | Date | string
    updatedAt?: DateTimeFilter<"ExceptionTicket"> | Date | string
    waybill?: XOR<WaybillSnapshotRelationFilter, WaybillSnapshotWhereInput>
    scanRecords?: ScanRecordListRelationFilter
    approvals?: ApprovalRecordListRelationFilter
    payouts?: PayoutRecordListRelationFilter
    inventoryLogs?: InventoryRecordListRelationFilter
  }

  export type ExceptionTicketOrderByWithRelationInput = {
    id?: SortOrder
    waybillId?: SortOrder
    source?: SortOrder
    type?: SortOrder
    status?: SortOrder
    submitter?: SortOrder
    submitTime?: SortOrder
    resubmitCount?: SortOrder
    version?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    waybill?: WaybillSnapshotOrderByWithRelationInput
    scanRecords?: ScanRecordOrderByRelationAggregateInput
    approvals?: ApprovalRecordOrderByRelationAggregateInput
    payouts?: PayoutRecordOrderByRelationAggregateInput
    inventoryLogs?: InventoryRecordOrderByRelationAggregateInput
  }

  export type ExceptionTicketWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ExceptionTicketWhereInput | ExceptionTicketWhereInput[]
    OR?: ExceptionTicketWhereInput[]
    NOT?: ExceptionTicketWhereInput | ExceptionTicketWhereInput[]
    waybillId?: StringFilter<"ExceptionTicket"> | string
    source?: StringFilter<"ExceptionTicket"> | string
    type?: StringFilter<"ExceptionTicket"> | string
    status?: StringFilter<"ExceptionTicket"> | string
    submitter?: StringFilter<"ExceptionTicket"> | string
    submitTime?: DateTimeFilter<"ExceptionTicket"> | Date | string
    resubmitCount?: IntFilter<"ExceptionTicket"> | number
    version?: IntFilter<"ExceptionTicket"> | number
    description?: StringNullableFilter<"ExceptionTicket"> | string | null
    createdAt?: DateTimeFilter<"ExceptionTicket"> | Date | string
    updatedAt?: DateTimeFilter<"ExceptionTicket"> | Date | string
    waybill?: XOR<WaybillSnapshotRelationFilter, WaybillSnapshotWhereInput>
    scanRecords?: ScanRecordListRelationFilter
    approvals?: ApprovalRecordListRelationFilter
    payouts?: PayoutRecordListRelationFilter
    inventoryLogs?: InventoryRecordListRelationFilter
  }, "id">

  export type ExceptionTicketOrderByWithAggregationInput = {
    id?: SortOrder
    waybillId?: SortOrder
    source?: SortOrder
    type?: SortOrder
    status?: SortOrder
    submitter?: SortOrder
    submitTime?: SortOrder
    resubmitCount?: SortOrder
    version?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ExceptionTicketCountOrderByAggregateInput
    _avg?: ExceptionTicketAvgOrderByAggregateInput
    _max?: ExceptionTicketMaxOrderByAggregateInput
    _min?: ExceptionTicketMinOrderByAggregateInput
    _sum?: ExceptionTicketSumOrderByAggregateInput
  }

  export type ExceptionTicketScalarWhereWithAggregatesInput = {
    AND?: ExceptionTicketScalarWhereWithAggregatesInput | ExceptionTicketScalarWhereWithAggregatesInput[]
    OR?: ExceptionTicketScalarWhereWithAggregatesInput[]
    NOT?: ExceptionTicketScalarWhereWithAggregatesInput | ExceptionTicketScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ExceptionTicket"> | string
    waybillId?: StringWithAggregatesFilter<"ExceptionTicket"> | string
    source?: StringWithAggregatesFilter<"ExceptionTicket"> | string
    type?: StringWithAggregatesFilter<"ExceptionTicket"> | string
    status?: StringWithAggregatesFilter<"ExceptionTicket"> | string
    submitter?: StringWithAggregatesFilter<"ExceptionTicket"> | string
    submitTime?: DateTimeWithAggregatesFilter<"ExceptionTicket"> | Date | string
    resubmitCount?: IntWithAggregatesFilter<"ExceptionTicket"> | number
    version?: IntWithAggregatesFilter<"ExceptionTicket"> | number
    description?: StringNullableWithAggregatesFilter<"ExceptionTicket"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ExceptionTicket"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ExceptionTicket"> | Date | string
  }

  export type ApprovalRecordWhereInput = {
    AND?: ApprovalRecordWhereInput | ApprovalRecordWhereInput[]
    OR?: ApprovalRecordWhereInput[]
    NOT?: ApprovalRecordWhereInput | ApprovalRecordWhereInput[]
    id?: StringFilter<"ApprovalRecord"> | string
    ticketId?: StringFilter<"ApprovalRecord"> | string
    approver?: StringFilter<"ApprovalRecord"> | string
    level?: IntFilter<"ApprovalRecord"> | number
    opinion?: StringNullableFilter<"ApprovalRecord"> | string | null
    result?: StringFilter<"ApprovalRecord"> | string
    actionTime?: DateTimeFilter<"ApprovalRecord"> | Date | string
    ticket?: XOR<ExceptionTicketRelationFilter, ExceptionTicketWhereInput>
  }

  export type ApprovalRecordOrderByWithRelationInput = {
    id?: SortOrder
    ticketId?: SortOrder
    approver?: SortOrder
    level?: SortOrder
    opinion?: SortOrderInput | SortOrder
    result?: SortOrder
    actionTime?: SortOrder
    ticket?: ExceptionTicketOrderByWithRelationInput
  }

  export type ApprovalRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ApprovalRecordWhereInput | ApprovalRecordWhereInput[]
    OR?: ApprovalRecordWhereInput[]
    NOT?: ApprovalRecordWhereInput | ApprovalRecordWhereInput[]
    ticketId?: StringFilter<"ApprovalRecord"> | string
    approver?: StringFilter<"ApprovalRecord"> | string
    level?: IntFilter<"ApprovalRecord"> | number
    opinion?: StringNullableFilter<"ApprovalRecord"> | string | null
    result?: StringFilter<"ApprovalRecord"> | string
    actionTime?: DateTimeFilter<"ApprovalRecord"> | Date | string
    ticket?: XOR<ExceptionTicketRelationFilter, ExceptionTicketWhereInput>
  }, "id">

  export type ApprovalRecordOrderByWithAggregationInput = {
    id?: SortOrder
    ticketId?: SortOrder
    approver?: SortOrder
    level?: SortOrder
    opinion?: SortOrderInput | SortOrder
    result?: SortOrder
    actionTime?: SortOrder
    _count?: ApprovalRecordCountOrderByAggregateInput
    _avg?: ApprovalRecordAvgOrderByAggregateInput
    _max?: ApprovalRecordMaxOrderByAggregateInput
    _min?: ApprovalRecordMinOrderByAggregateInput
    _sum?: ApprovalRecordSumOrderByAggregateInput
  }

  export type ApprovalRecordScalarWhereWithAggregatesInput = {
    AND?: ApprovalRecordScalarWhereWithAggregatesInput | ApprovalRecordScalarWhereWithAggregatesInput[]
    OR?: ApprovalRecordScalarWhereWithAggregatesInput[]
    NOT?: ApprovalRecordScalarWhereWithAggregatesInput | ApprovalRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ApprovalRecord"> | string
    ticketId?: StringWithAggregatesFilter<"ApprovalRecord"> | string
    approver?: StringWithAggregatesFilter<"ApprovalRecord"> | string
    level?: IntWithAggregatesFilter<"ApprovalRecord"> | number
    opinion?: StringNullableWithAggregatesFilter<"ApprovalRecord"> | string | null
    result?: StringWithAggregatesFilter<"ApprovalRecord"> | string
    actionTime?: DateTimeWithAggregatesFilter<"ApprovalRecord"> | Date | string
  }

  export type PayoutRecordWhereInput = {
    AND?: PayoutRecordWhereInput | PayoutRecordWhereInput[]
    OR?: PayoutRecordWhereInput[]
    NOT?: PayoutRecordWhereInput | PayoutRecordWhereInput[]
    id?: StringFilter<"PayoutRecord"> | string
    ticketId?: StringFilter<"PayoutRecord"> | string
    direction?: StringFilter<"PayoutRecord"> | string
    amount?: DecimalFilter<"PayoutRecord"> | Decimal | DecimalJsLike | number | string
    status?: StringFilter<"PayoutRecord"> | string
    accountingMethod?: StringNullableFilter<"PayoutRecord"> | string | null
    createdAt?: DateTimeFilter<"PayoutRecord"> | Date | string
    ticket?: XOR<ExceptionTicketRelationFilter, ExceptionTicketWhereInput>
  }

  export type PayoutRecordOrderByWithRelationInput = {
    id?: SortOrder
    ticketId?: SortOrder
    direction?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    accountingMethod?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    ticket?: ExceptionTicketOrderByWithRelationInput
  }

  export type PayoutRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PayoutRecordWhereInput | PayoutRecordWhereInput[]
    OR?: PayoutRecordWhereInput[]
    NOT?: PayoutRecordWhereInput | PayoutRecordWhereInput[]
    ticketId?: StringFilter<"PayoutRecord"> | string
    direction?: StringFilter<"PayoutRecord"> | string
    amount?: DecimalFilter<"PayoutRecord"> | Decimal | DecimalJsLike | number | string
    status?: StringFilter<"PayoutRecord"> | string
    accountingMethod?: StringNullableFilter<"PayoutRecord"> | string | null
    createdAt?: DateTimeFilter<"PayoutRecord"> | Date | string
    ticket?: XOR<ExceptionTicketRelationFilter, ExceptionTicketWhereInput>
  }, "id">

  export type PayoutRecordOrderByWithAggregationInput = {
    id?: SortOrder
    ticketId?: SortOrder
    direction?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    accountingMethod?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PayoutRecordCountOrderByAggregateInput
    _avg?: PayoutRecordAvgOrderByAggregateInput
    _max?: PayoutRecordMaxOrderByAggregateInput
    _min?: PayoutRecordMinOrderByAggregateInput
    _sum?: PayoutRecordSumOrderByAggregateInput
  }

  export type PayoutRecordScalarWhereWithAggregatesInput = {
    AND?: PayoutRecordScalarWhereWithAggregatesInput | PayoutRecordScalarWhereWithAggregatesInput[]
    OR?: PayoutRecordScalarWhereWithAggregatesInput[]
    NOT?: PayoutRecordScalarWhereWithAggregatesInput | PayoutRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PayoutRecord"> | string
    ticketId?: StringWithAggregatesFilter<"PayoutRecord"> | string
    direction?: StringWithAggregatesFilter<"PayoutRecord"> | string
    amount?: DecimalWithAggregatesFilter<"PayoutRecord"> | Decimal | DecimalJsLike | number | string
    status?: StringWithAggregatesFilter<"PayoutRecord"> | string
    accountingMethod?: StringNullableWithAggregatesFilter<"PayoutRecord"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PayoutRecord"> | Date | string
  }

  export type InventoryRecordWhereInput = {
    AND?: InventoryRecordWhereInput | InventoryRecordWhereInput[]
    OR?: InventoryRecordWhereInput[]
    NOT?: InventoryRecordWhereInput | InventoryRecordWhereInput[]
    id?: StringFilter<"InventoryRecord"> | string
    ticketId?: StringNullableFilter<"InventoryRecord"> | string | null
    skuCode?: StringFilter<"InventoryRecord"> | string
    changeQty?: IntFilter<"InventoryRecord"> | number
    type?: StringFilter<"InventoryRecord"> | string
    createdAt?: DateTimeFilter<"InventoryRecord"> | Date | string
    ticket?: XOR<ExceptionTicketNullableRelationFilter, ExceptionTicketWhereInput> | null
  }

  export type InventoryRecordOrderByWithRelationInput = {
    id?: SortOrder
    ticketId?: SortOrderInput | SortOrder
    skuCode?: SortOrder
    changeQty?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    ticket?: ExceptionTicketOrderByWithRelationInput
  }

  export type InventoryRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InventoryRecordWhereInput | InventoryRecordWhereInput[]
    OR?: InventoryRecordWhereInput[]
    NOT?: InventoryRecordWhereInput | InventoryRecordWhereInput[]
    ticketId?: StringNullableFilter<"InventoryRecord"> | string | null
    skuCode?: StringFilter<"InventoryRecord"> | string
    changeQty?: IntFilter<"InventoryRecord"> | number
    type?: StringFilter<"InventoryRecord"> | string
    createdAt?: DateTimeFilter<"InventoryRecord"> | Date | string
    ticket?: XOR<ExceptionTicketNullableRelationFilter, ExceptionTicketWhereInput> | null
  }, "id">

  export type InventoryRecordOrderByWithAggregationInput = {
    id?: SortOrder
    ticketId?: SortOrderInput | SortOrder
    skuCode?: SortOrder
    changeQty?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
    _count?: InventoryRecordCountOrderByAggregateInput
    _avg?: InventoryRecordAvgOrderByAggregateInput
    _max?: InventoryRecordMaxOrderByAggregateInput
    _min?: InventoryRecordMinOrderByAggregateInput
    _sum?: InventoryRecordSumOrderByAggregateInput
  }

  export type InventoryRecordScalarWhereWithAggregatesInput = {
    AND?: InventoryRecordScalarWhereWithAggregatesInput | InventoryRecordScalarWhereWithAggregatesInput[]
    OR?: InventoryRecordScalarWhereWithAggregatesInput[]
    NOT?: InventoryRecordScalarWhereWithAggregatesInput | InventoryRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"InventoryRecord"> | string
    ticketId?: StringNullableWithAggregatesFilter<"InventoryRecord"> | string | null
    skuCode?: StringWithAggregatesFilter<"InventoryRecord"> | string
    changeQty?: IntWithAggregatesFilter<"InventoryRecord"> | number
    type?: StringWithAggregatesFilter<"InventoryRecord"> | string
    createdAt?: DateTimeWithAggregatesFilter<"InventoryRecord"> | Date | string
  }

  export type ApiSyncLogWhereInput = {
    AND?: ApiSyncLogWhereInput | ApiSyncLogWhereInput[]
    OR?: ApiSyncLogWhereInput[]
    NOT?: ApiSyncLogWhereInput | ApiSyncLogWhereInput[]
    id?: StringFilter<"ApiSyncLog"> | string
    requestId?: StringNullableFilter<"ApiSyncLog"> | string | null
    apiName?: StringFilter<"ApiSyncLog"> | string
    requestParams?: StringFilter<"ApiSyncLog"> | string
    responseContent?: StringFilter<"ApiSyncLog"> | string
    success?: BoolFilter<"ApiSyncLog"> | boolean
    latency?: IntFilter<"ApiSyncLog"> | number
    createdAt?: DateTimeFilter<"ApiSyncLog"> | Date | string
  }

  export type ApiSyncLogOrderByWithRelationInput = {
    id?: SortOrder
    requestId?: SortOrderInput | SortOrder
    apiName?: SortOrder
    requestParams?: SortOrder
    responseContent?: SortOrder
    success?: SortOrder
    latency?: SortOrder
    createdAt?: SortOrder
  }

  export type ApiSyncLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ApiSyncLogWhereInput | ApiSyncLogWhereInput[]
    OR?: ApiSyncLogWhereInput[]
    NOT?: ApiSyncLogWhereInput | ApiSyncLogWhereInput[]
    requestId?: StringNullableFilter<"ApiSyncLog"> | string | null
    apiName?: StringFilter<"ApiSyncLog"> | string
    requestParams?: StringFilter<"ApiSyncLog"> | string
    responseContent?: StringFilter<"ApiSyncLog"> | string
    success?: BoolFilter<"ApiSyncLog"> | boolean
    latency?: IntFilter<"ApiSyncLog"> | number
    createdAt?: DateTimeFilter<"ApiSyncLog"> | Date | string
  }, "id">

  export type ApiSyncLogOrderByWithAggregationInput = {
    id?: SortOrder
    requestId?: SortOrderInput | SortOrder
    apiName?: SortOrder
    requestParams?: SortOrder
    responseContent?: SortOrder
    success?: SortOrder
    latency?: SortOrder
    createdAt?: SortOrder
    _count?: ApiSyncLogCountOrderByAggregateInput
    _avg?: ApiSyncLogAvgOrderByAggregateInput
    _max?: ApiSyncLogMaxOrderByAggregateInput
    _min?: ApiSyncLogMinOrderByAggregateInput
    _sum?: ApiSyncLogSumOrderByAggregateInput
  }

  export type ApiSyncLogScalarWhereWithAggregatesInput = {
    AND?: ApiSyncLogScalarWhereWithAggregatesInput | ApiSyncLogScalarWhereWithAggregatesInput[]
    OR?: ApiSyncLogScalarWhereWithAggregatesInput[]
    NOT?: ApiSyncLogScalarWhereWithAggregatesInput | ApiSyncLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ApiSyncLog"> | string
    requestId?: StringNullableWithAggregatesFilter<"ApiSyncLog"> | string | null
    apiName?: StringWithAggregatesFilter<"ApiSyncLog"> | string
    requestParams?: StringWithAggregatesFilter<"ApiSyncLog"> | string
    responseContent?: StringWithAggregatesFilter<"ApiSyncLog"> | string
    success?: BoolWithAggregatesFilter<"ApiSyncLog"> | boolean
    latency?: IntWithAggregatesFilter<"ApiSyncLog"> | number
    createdAt?: DateTimeWithAggregatesFilter<"ApiSyncLog"> | Date | string
  }

  export type WaybillCreateInput = {
    id?: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    skuSpec?: string | null
    remark?: string | null
    batchId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WaybillUncheckedCreateInput = {
    id?: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    skuSpec?: string | null
    remark?: string | null
    batchId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WaybillUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    skuSpec?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
    batchId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaybillUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    skuSpec?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
    batchId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaybillCreateManyInput = {
    id?: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    skuSpec?: string | null
    remark?: string | null
    batchId: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WaybillUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    skuSpec?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
    batchId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaybillUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    skuSpec?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
    batchId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MappingRuleCreateInput = {
    id?: string
    fingerprint: string
    mappings: string
    templateName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MappingRuleUncheckedCreateInput = {
    id?: string
    fingerprint: string
    mappings: string
    templateName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MappingRuleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    mappings?: StringFieldUpdateOperationsInput | string
    templateName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MappingRuleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    mappings?: StringFieldUpdateOperationsInput | string
    templateName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MappingRuleCreateManyInput = {
    id?: string
    fingerprint: string
    mappings: string
    templateName?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MappingRuleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    mappings?: StringFieldUpdateOperationsInput | string
    templateName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MappingRuleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    mappings?: StringFieldUpdateOperationsInput | string
    templateName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaybillSnapshotCreateInput = {
    id: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    amount?: Decimal | DecimalJsLike | number | string
    syncTime?: Date | string
    tickets?: ExceptionTicketCreateNestedManyWithoutWaybillInput
    scanRecords?: ScanRecordCreateNestedManyWithoutWaybillInput
  }

  export type WaybillSnapshotUncheckedCreateInput = {
    id: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    amount?: Decimal | DecimalJsLike | number | string
    syncTime?: Date | string
    tickets?: ExceptionTicketUncheckedCreateNestedManyWithoutWaybillInput
    scanRecords?: ScanRecordUncheckedCreateNestedManyWithoutWaybillInput
  }

  export type WaybillSnapshotUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFieldUpdateOperationsInput | Date | string
    tickets?: ExceptionTicketUpdateManyWithoutWaybillNestedInput
    scanRecords?: ScanRecordUpdateManyWithoutWaybillNestedInput
  }

  export type WaybillSnapshotUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFieldUpdateOperationsInput | Date | string
    tickets?: ExceptionTicketUncheckedUpdateManyWithoutWaybillNestedInput
    scanRecords?: ScanRecordUncheckedUpdateManyWithoutWaybillNestedInput
  }

  export type WaybillSnapshotCreateManyInput = {
    id: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    amount?: Decimal | DecimalJsLike | number | string
    syncTime?: Date | string
  }

  export type WaybillSnapshotUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaybillSnapshotUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScanRecordCreateInput = {
    id?: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    remark?: string | null
    waybill: WaybillSnapshotCreateNestedOneWithoutScanRecordsInput
    ticket?: ExceptionTicketCreateNestedOneWithoutScanRecordsInput
    rule?: QcRuleCreateNestedOneWithoutScanRecordsInput
  }

  export type ScanRecordUncheckedCreateInput = {
    id?: string
    waybillId: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    ruleId?: string | null
    ticketId?: string | null
    remark?: string | null
  }

  export type ScanRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    remark?: NullableStringFieldUpdateOperationsInput | string | null
    waybill?: WaybillSnapshotUpdateOneRequiredWithoutScanRecordsNestedInput
    ticket?: ExceptionTicketUpdateOneWithoutScanRecordsNestedInput
    rule?: QcRuleUpdateOneWithoutScanRecordsNestedInput
  }

  export type ScanRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    ticketId?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ScanRecordCreateManyInput = {
    id?: string
    waybillId: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    ruleId?: string | null
    ticketId?: string | null
    remark?: string | null
  }

  export type ScanRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    remark?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ScanRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    ticketId?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type QcRuleCreateInput = {
    id?: string
    ruleName: string
    conditionType: string
    threshold: string
    severity: string
    autoTicket?: boolean
    initApprovalLevel?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    scanRecords?: ScanRecordCreateNestedManyWithoutRuleInput
  }

  export type QcRuleUncheckedCreateInput = {
    id?: string
    ruleName: string
    conditionType: string
    threshold: string
    severity: string
    autoTicket?: boolean
    initApprovalLevel?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    scanRecords?: ScanRecordUncheckedCreateNestedManyWithoutRuleInput
  }

  export type QcRuleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleName?: StringFieldUpdateOperationsInput | string
    conditionType?: StringFieldUpdateOperationsInput | string
    threshold?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    autoTicket?: BoolFieldUpdateOperationsInput | boolean
    initApprovalLevel?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUpdateManyWithoutRuleNestedInput
  }

  export type QcRuleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleName?: StringFieldUpdateOperationsInput | string
    conditionType?: StringFieldUpdateOperationsInput | string
    threshold?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    autoTicket?: BoolFieldUpdateOperationsInput | boolean
    initApprovalLevel?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUncheckedUpdateManyWithoutRuleNestedInput
  }

  export type QcRuleCreateManyInput = {
    id?: string
    ruleName: string
    conditionType: string
    threshold: string
    severity: string
    autoTicket?: boolean
    initApprovalLevel?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type QcRuleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleName?: StringFieldUpdateOperationsInput | string
    conditionType?: StringFieldUpdateOperationsInput | string
    threshold?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    autoTicket?: BoolFieldUpdateOperationsInput | boolean
    initApprovalLevel?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QcRuleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleName?: StringFieldUpdateOperationsInput | string
    conditionType?: StringFieldUpdateOperationsInput | string
    threshold?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    autoTicket?: BoolFieldUpdateOperationsInput | boolean
    initApprovalLevel?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExceptionTicketCreateInput = {
    id?: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    waybill: WaybillSnapshotCreateNestedOneWithoutTicketsInput
    scanRecords?: ScanRecordCreateNestedManyWithoutTicketInput
    approvals?: ApprovalRecordCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketUncheckedCreateInput = {
    id?: string
    waybillId: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    scanRecords?: ScanRecordUncheckedCreateNestedManyWithoutTicketInput
    approvals?: ApprovalRecordUncheckedCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordUncheckedCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordUncheckedCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    waybill?: WaybillSnapshotUpdateOneRequiredWithoutTicketsNestedInput
    scanRecords?: ScanRecordUpdateManyWithoutTicketNestedInput
    approvals?: ApprovalRecordUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUncheckedUpdateManyWithoutTicketNestedInput
    approvals?: ApprovalRecordUncheckedUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUncheckedUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUncheckedUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketCreateManyInput = {
    id?: string
    waybillId: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ExceptionTicketUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ExceptionTicketUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApprovalRecordCreateInput = {
    id?: string
    approver: string
    level: number
    opinion?: string | null
    result: string
    actionTime?: Date | string
    ticket: ExceptionTicketCreateNestedOneWithoutApprovalsInput
  }

  export type ApprovalRecordUncheckedCreateInput = {
    id?: string
    ticketId: string
    approver: string
    level: number
    opinion?: string | null
    result: string
    actionTime?: Date | string
  }

  export type ApprovalRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    approver?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    opinion?: NullableStringFieldUpdateOperationsInput | string | null
    result?: StringFieldUpdateOperationsInput | string
    actionTime?: DateTimeFieldUpdateOperationsInput | Date | string
    ticket?: ExceptionTicketUpdateOneRequiredWithoutApprovalsNestedInput
  }

  export type ApprovalRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ticketId?: StringFieldUpdateOperationsInput | string
    approver?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    opinion?: NullableStringFieldUpdateOperationsInput | string | null
    result?: StringFieldUpdateOperationsInput | string
    actionTime?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApprovalRecordCreateManyInput = {
    id?: string
    ticketId: string
    approver: string
    level: number
    opinion?: string | null
    result: string
    actionTime?: Date | string
  }

  export type ApprovalRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    approver?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    opinion?: NullableStringFieldUpdateOperationsInput | string | null
    result?: StringFieldUpdateOperationsInput | string
    actionTime?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApprovalRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    ticketId?: StringFieldUpdateOperationsInput | string
    approver?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    opinion?: NullableStringFieldUpdateOperationsInput | string | null
    result?: StringFieldUpdateOperationsInput | string
    actionTime?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordCreateInput = {
    id?: string
    direction: string
    amount: Decimal | DecimalJsLike | number | string
    status?: string
    accountingMethod?: string | null
    createdAt?: Date | string
    ticket: ExceptionTicketCreateNestedOneWithoutPayoutsInput
  }

  export type PayoutRecordUncheckedCreateInput = {
    id?: string
    ticketId: string
    direction: string
    amount: Decimal | DecimalJsLike | number | string
    status?: string
    accountingMethod?: string | null
    createdAt?: Date | string
  }

  export type PayoutRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    direction?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    accountingMethod?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ticket?: ExceptionTicketUpdateOneRequiredWithoutPayoutsNestedInput
  }

  export type PayoutRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ticketId?: StringFieldUpdateOperationsInput | string
    direction?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    accountingMethod?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordCreateManyInput = {
    id?: string
    ticketId: string
    direction: string
    amount: Decimal | DecimalJsLike | number | string
    status?: string
    accountingMethod?: string | null
    createdAt?: Date | string
  }

  export type PayoutRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    direction?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    accountingMethod?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    ticketId?: StringFieldUpdateOperationsInput | string
    direction?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    accountingMethod?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryRecordCreateInput = {
    id?: string
    skuCode: string
    changeQty: number
    type: string
    createdAt?: Date | string
    ticket?: ExceptionTicketCreateNestedOneWithoutInventoryLogsInput
  }

  export type InventoryRecordUncheckedCreateInput = {
    id?: string
    ticketId?: string | null
    skuCode: string
    changeQty: number
    type: string
    createdAt?: Date | string
  }

  export type InventoryRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    changeQty?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ticket?: ExceptionTicketUpdateOneWithoutInventoryLogsNestedInput
  }

  export type InventoryRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ticketId?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: StringFieldUpdateOperationsInput | string
    changeQty?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryRecordCreateManyInput = {
    id?: string
    ticketId?: string | null
    skuCode: string
    changeQty: number
    type: string
    createdAt?: Date | string
  }

  export type InventoryRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    changeQty?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    ticketId?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: StringFieldUpdateOperationsInput | string
    changeQty?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApiSyncLogCreateInput = {
    id?: string
    requestId?: string | null
    apiName: string
    requestParams: string
    responseContent: string
    success: boolean
    latency: number
    createdAt?: Date | string
  }

  export type ApiSyncLogUncheckedCreateInput = {
    id?: string
    requestId?: string | null
    apiName: string
    requestParams: string
    responseContent: string
    success: boolean
    latency: number
    createdAt?: Date | string
  }

  export type ApiSyncLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    requestId?: NullableStringFieldUpdateOperationsInput | string | null
    apiName?: StringFieldUpdateOperationsInput | string
    requestParams?: StringFieldUpdateOperationsInput | string
    responseContent?: StringFieldUpdateOperationsInput | string
    success?: BoolFieldUpdateOperationsInput | boolean
    latency?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApiSyncLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    requestId?: NullableStringFieldUpdateOperationsInput | string | null
    apiName?: StringFieldUpdateOperationsInput | string
    requestParams?: StringFieldUpdateOperationsInput | string
    responseContent?: StringFieldUpdateOperationsInput | string
    success?: BoolFieldUpdateOperationsInput | boolean
    latency?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApiSyncLogCreateManyInput = {
    id?: string
    requestId?: string | null
    apiName: string
    requestParams: string
    responseContent: string
    success: boolean
    latency: number
    createdAt?: Date | string
  }

  export type ApiSyncLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    requestId?: NullableStringFieldUpdateOperationsInput | string | null
    apiName?: StringFieldUpdateOperationsInput | string
    requestParams?: StringFieldUpdateOperationsInput | string
    responseContent?: StringFieldUpdateOperationsInput | string
    success?: BoolFieldUpdateOperationsInput | boolean
    latency?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApiSyncLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    requestId?: NullableStringFieldUpdateOperationsInput | string | null
    apiName?: StringFieldUpdateOperationsInput | string
    requestParams?: StringFieldUpdateOperationsInput | string
    responseContent?: StringFieldUpdateOperationsInput | string
    success?: BoolFieldUpdateOperationsInput | boolean
    latency?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type WaybillCountOrderByAggregateInput = {
    id?: SortOrder
    externalCode?: SortOrder
    receiverStore?: SortOrder
    receiverName?: SortOrder
    receiverPhone?: SortOrder
    receiverAddress?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    skuSpec?: SortOrder
    remark?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaybillAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type WaybillMaxOrderByAggregateInput = {
    id?: SortOrder
    externalCode?: SortOrder
    receiverStore?: SortOrder
    receiverName?: SortOrder
    receiverPhone?: SortOrder
    receiverAddress?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    skuSpec?: SortOrder
    remark?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaybillMinOrderByAggregateInput = {
    id?: SortOrder
    externalCode?: SortOrder
    receiverStore?: SortOrder
    receiverName?: SortOrder
    receiverPhone?: SortOrder
    receiverAddress?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    skuSpec?: SortOrder
    remark?: SortOrder
    batchId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaybillSumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type MappingRuleCountOrderByAggregateInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    mappings?: SortOrder
    templateName?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MappingRuleMaxOrderByAggregateInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    mappings?: SortOrder
    templateName?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MappingRuleMinOrderByAggregateInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    mappings?: SortOrder
    templateName?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type ExceptionTicketListRelationFilter = {
    every?: ExceptionTicketWhereInput
    some?: ExceptionTicketWhereInput
    none?: ExceptionTicketWhereInput
  }

  export type ScanRecordListRelationFilter = {
    every?: ScanRecordWhereInput
    some?: ScanRecordWhereInput
    none?: ScanRecordWhereInput
  }

  export type ExceptionTicketOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ScanRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WaybillSnapshotCountOrderByAggregateInput = {
    id?: SortOrder
    externalCode?: SortOrder
    receiverStore?: SortOrder
    receiverName?: SortOrder
    receiverPhone?: SortOrder
    receiverAddress?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    syncTime?: SortOrder
  }

  export type WaybillSnapshotAvgOrderByAggregateInput = {
    quantity?: SortOrder
    amount?: SortOrder
  }

  export type WaybillSnapshotMaxOrderByAggregateInput = {
    id?: SortOrder
    externalCode?: SortOrder
    receiverStore?: SortOrder
    receiverName?: SortOrder
    receiverPhone?: SortOrder
    receiverAddress?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    syncTime?: SortOrder
  }

  export type WaybillSnapshotMinOrderByAggregateInput = {
    id?: SortOrder
    externalCode?: SortOrder
    receiverStore?: SortOrder
    receiverName?: SortOrder
    receiverPhone?: SortOrder
    receiverAddress?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    amount?: SortOrder
    syncTime?: SortOrder
  }

  export type WaybillSnapshotSumOrderByAggregateInput = {
    quantity?: SortOrder
    amount?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type WaybillSnapshotRelationFilter = {
    is?: WaybillSnapshotWhereInput
    isNot?: WaybillSnapshotWhereInput
  }

  export type ExceptionTicketNullableRelationFilter = {
    is?: ExceptionTicketWhereInput | null
    isNot?: ExceptionTicketWhereInput | null
  }

  export type QcRuleNullableRelationFilter = {
    is?: QcRuleWhereInput | null
    isNot?: QcRuleWhereInput | null
  }

  export type ScanRecordCountOrderByAggregateInput = {
    id?: SortOrder
    waybillId?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    operator?: SortOrder
    scanTime?: SortOrder
    result?: SortOrder
    qcStatus?: SortOrder
    ruleId?: SortOrder
    ticketId?: SortOrder
    remark?: SortOrder
  }

  export type ScanRecordAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type ScanRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    waybillId?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    operator?: SortOrder
    scanTime?: SortOrder
    result?: SortOrder
    qcStatus?: SortOrder
    ruleId?: SortOrder
    ticketId?: SortOrder
    remark?: SortOrder
  }

  export type ScanRecordMinOrderByAggregateInput = {
    id?: SortOrder
    waybillId?: SortOrder
    skuCode?: SortOrder
    skuName?: SortOrder
    quantity?: SortOrder
    operator?: SortOrder
    scanTime?: SortOrder
    result?: SortOrder
    qcStatus?: SortOrder
    ruleId?: SortOrder
    ticketId?: SortOrder
    remark?: SortOrder
  }

  export type ScanRecordSumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type QcRuleCountOrderByAggregateInput = {
    id?: SortOrder
    ruleName?: SortOrder
    conditionType?: SortOrder
    threshold?: SortOrder
    severity?: SortOrder
    autoTicket?: SortOrder
    initApprovalLevel?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type QcRuleAvgOrderByAggregateInput = {
    initApprovalLevel?: SortOrder
  }

  export type QcRuleMaxOrderByAggregateInput = {
    id?: SortOrder
    ruleName?: SortOrder
    conditionType?: SortOrder
    threshold?: SortOrder
    severity?: SortOrder
    autoTicket?: SortOrder
    initApprovalLevel?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type QcRuleMinOrderByAggregateInput = {
    id?: SortOrder
    ruleName?: SortOrder
    conditionType?: SortOrder
    threshold?: SortOrder
    severity?: SortOrder
    autoTicket?: SortOrder
    initApprovalLevel?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type QcRuleSumOrderByAggregateInput = {
    initApprovalLevel?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ApprovalRecordListRelationFilter = {
    every?: ApprovalRecordWhereInput
    some?: ApprovalRecordWhereInput
    none?: ApprovalRecordWhereInput
  }

  export type PayoutRecordListRelationFilter = {
    every?: PayoutRecordWhereInput
    some?: PayoutRecordWhereInput
    none?: PayoutRecordWhereInput
  }

  export type InventoryRecordListRelationFilter = {
    every?: InventoryRecordWhereInput
    some?: InventoryRecordWhereInput
    none?: InventoryRecordWhereInput
  }

  export type ApprovalRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PayoutRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InventoryRecordOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExceptionTicketCountOrderByAggregateInput = {
    id?: SortOrder
    waybillId?: SortOrder
    source?: SortOrder
    type?: SortOrder
    status?: SortOrder
    submitter?: SortOrder
    submitTime?: SortOrder
    resubmitCount?: SortOrder
    version?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExceptionTicketAvgOrderByAggregateInput = {
    resubmitCount?: SortOrder
    version?: SortOrder
  }

  export type ExceptionTicketMaxOrderByAggregateInput = {
    id?: SortOrder
    waybillId?: SortOrder
    source?: SortOrder
    type?: SortOrder
    status?: SortOrder
    submitter?: SortOrder
    submitTime?: SortOrder
    resubmitCount?: SortOrder
    version?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExceptionTicketMinOrderByAggregateInput = {
    id?: SortOrder
    waybillId?: SortOrder
    source?: SortOrder
    type?: SortOrder
    status?: SortOrder
    submitter?: SortOrder
    submitTime?: SortOrder
    resubmitCount?: SortOrder
    version?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ExceptionTicketSumOrderByAggregateInput = {
    resubmitCount?: SortOrder
    version?: SortOrder
  }

  export type ExceptionTicketRelationFilter = {
    is?: ExceptionTicketWhereInput
    isNot?: ExceptionTicketWhereInput
  }

  export type ApprovalRecordCountOrderByAggregateInput = {
    id?: SortOrder
    ticketId?: SortOrder
    approver?: SortOrder
    level?: SortOrder
    opinion?: SortOrder
    result?: SortOrder
    actionTime?: SortOrder
  }

  export type ApprovalRecordAvgOrderByAggregateInput = {
    level?: SortOrder
  }

  export type ApprovalRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    ticketId?: SortOrder
    approver?: SortOrder
    level?: SortOrder
    opinion?: SortOrder
    result?: SortOrder
    actionTime?: SortOrder
  }

  export type ApprovalRecordMinOrderByAggregateInput = {
    id?: SortOrder
    ticketId?: SortOrder
    approver?: SortOrder
    level?: SortOrder
    opinion?: SortOrder
    result?: SortOrder
    actionTime?: SortOrder
  }

  export type ApprovalRecordSumOrderByAggregateInput = {
    level?: SortOrder
  }

  export type PayoutRecordCountOrderByAggregateInput = {
    id?: SortOrder
    ticketId?: SortOrder
    direction?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    accountingMethod?: SortOrder
    createdAt?: SortOrder
  }

  export type PayoutRecordAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type PayoutRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    ticketId?: SortOrder
    direction?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    accountingMethod?: SortOrder
    createdAt?: SortOrder
  }

  export type PayoutRecordMinOrderByAggregateInput = {
    id?: SortOrder
    ticketId?: SortOrder
    direction?: SortOrder
    amount?: SortOrder
    status?: SortOrder
    accountingMethod?: SortOrder
    createdAt?: SortOrder
  }

  export type PayoutRecordSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type InventoryRecordCountOrderByAggregateInput = {
    id?: SortOrder
    ticketId?: SortOrder
    skuCode?: SortOrder
    changeQty?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryRecordAvgOrderByAggregateInput = {
    changeQty?: SortOrder
  }

  export type InventoryRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    ticketId?: SortOrder
    skuCode?: SortOrder
    changeQty?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryRecordMinOrderByAggregateInput = {
    id?: SortOrder
    ticketId?: SortOrder
    skuCode?: SortOrder
    changeQty?: SortOrder
    type?: SortOrder
    createdAt?: SortOrder
  }

  export type InventoryRecordSumOrderByAggregateInput = {
    changeQty?: SortOrder
  }

  export type ApiSyncLogCountOrderByAggregateInput = {
    id?: SortOrder
    requestId?: SortOrder
    apiName?: SortOrder
    requestParams?: SortOrder
    responseContent?: SortOrder
    success?: SortOrder
    latency?: SortOrder
    createdAt?: SortOrder
  }

  export type ApiSyncLogAvgOrderByAggregateInput = {
    latency?: SortOrder
  }

  export type ApiSyncLogMaxOrderByAggregateInput = {
    id?: SortOrder
    requestId?: SortOrder
    apiName?: SortOrder
    requestParams?: SortOrder
    responseContent?: SortOrder
    success?: SortOrder
    latency?: SortOrder
    createdAt?: SortOrder
  }

  export type ApiSyncLogMinOrderByAggregateInput = {
    id?: SortOrder
    requestId?: SortOrder
    apiName?: SortOrder
    requestParams?: SortOrder
    responseContent?: SortOrder
    success?: SortOrder
    latency?: SortOrder
    createdAt?: SortOrder
  }

  export type ApiSyncLogSumOrderByAggregateInput = {
    latency?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ExceptionTicketCreateNestedManyWithoutWaybillInput = {
    create?: XOR<ExceptionTicketCreateWithoutWaybillInput, ExceptionTicketUncheckedCreateWithoutWaybillInput> | ExceptionTicketCreateWithoutWaybillInput[] | ExceptionTicketUncheckedCreateWithoutWaybillInput[]
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutWaybillInput | ExceptionTicketCreateOrConnectWithoutWaybillInput[]
    createMany?: ExceptionTicketCreateManyWaybillInputEnvelope
    connect?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
  }

  export type ScanRecordCreateNestedManyWithoutWaybillInput = {
    create?: XOR<ScanRecordCreateWithoutWaybillInput, ScanRecordUncheckedCreateWithoutWaybillInput> | ScanRecordCreateWithoutWaybillInput[] | ScanRecordUncheckedCreateWithoutWaybillInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutWaybillInput | ScanRecordCreateOrConnectWithoutWaybillInput[]
    createMany?: ScanRecordCreateManyWaybillInputEnvelope
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
  }

  export type ExceptionTicketUncheckedCreateNestedManyWithoutWaybillInput = {
    create?: XOR<ExceptionTicketCreateWithoutWaybillInput, ExceptionTicketUncheckedCreateWithoutWaybillInput> | ExceptionTicketCreateWithoutWaybillInput[] | ExceptionTicketUncheckedCreateWithoutWaybillInput[]
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutWaybillInput | ExceptionTicketCreateOrConnectWithoutWaybillInput[]
    createMany?: ExceptionTicketCreateManyWaybillInputEnvelope
    connect?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
  }

  export type ScanRecordUncheckedCreateNestedManyWithoutWaybillInput = {
    create?: XOR<ScanRecordCreateWithoutWaybillInput, ScanRecordUncheckedCreateWithoutWaybillInput> | ScanRecordCreateWithoutWaybillInput[] | ScanRecordUncheckedCreateWithoutWaybillInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutWaybillInput | ScanRecordCreateOrConnectWithoutWaybillInput[]
    createMany?: ScanRecordCreateManyWaybillInputEnvelope
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type ExceptionTicketUpdateManyWithoutWaybillNestedInput = {
    create?: XOR<ExceptionTicketCreateWithoutWaybillInput, ExceptionTicketUncheckedCreateWithoutWaybillInput> | ExceptionTicketCreateWithoutWaybillInput[] | ExceptionTicketUncheckedCreateWithoutWaybillInput[]
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutWaybillInput | ExceptionTicketCreateOrConnectWithoutWaybillInput[]
    upsert?: ExceptionTicketUpsertWithWhereUniqueWithoutWaybillInput | ExceptionTicketUpsertWithWhereUniqueWithoutWaybillInput[]
    createMany?: ExceptionTicketCreateManyWaybillInputEnvelope
    set?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
    disconnect?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
    delete?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
    connect?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
    update?: ExceptionTicketUpdateWithWhereUniqueWithoutWaybillInput | ExceptionTicketUpdateWithWhereUniqueWithoutWaybillInput[]
    updateMany?: ExceptionTicketUpdateManyWithWhereWithoutWaybillInput | ExceptionTicketUpdateManyWithWhereWithoutWaybillInput[]
    deleteMany?: ExceptionTicketScalarWhereInput | ExceptionTicketScalarWhereInput[]
  }

  export type ScanRecordUpdateManyWithoutWaybillNestedInput = {
    create?: XOR<ScanRecordCreateWithoutWaybillInput, ScanRecordUncheckedCreateWithoutWaybillInput> | ScanRecordCreateWithoutWaybillInput[] | ScanRecordUncheckedCreateWithoutWaybillInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutWaybillInput | ScanRecordCreateOrConnectWithoutWaybillInput[]
    upsert?: ScanRecordUpsertWithWhereUniqueWithoutWaybillInput | ScanRecordUpsertWithWhereUniqueWithoutWaybillInput[]
    createMany?: ScanRecordCreateManyWaybillInputEnvelope
    set?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    disconnect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    delete?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    update?: ScanRecordUpdateWithWhereUniqueWithoutWaybillInput | ScanRecordUpdateWithWhereUniqueWithoutWaybillInput[]
    updateMany?: ScanRecordUpdateManyWithWhereWithoutWaybillInput | ScanRecordUpdateManyWithWhereWithoutWaybillInput[]
    deleteMany?: ScanRecordScalarWhereInput | ScanRecordScalarWhereInput[]
  }

  export type ExceptionTicketUncheckedUpdateManyWithoutWaybillNestedInput = {
    create?: XOR<ExceptionTicketCreateWithoutWaybillInput, ExceptionTicketUncheckedCreateWithoutWaybillInput> | ExceptionTicketCreateWithoutWaybillInput[] | ExceptionTicketUncheckedCreateWithoutWaybillInput[]
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutWaybillInput | ExceptionTicketCreateOrConnectWithoutWaybillInput[]
    upsert?: ExceptionTicketUpsertWithWhereUniqueWithoutWaybillInput | ExceptionTicketUpsertWithWhereUniqueWithoutWaybillInput[]
    createMany?: ExceptionTicketCreateManyWaybillInputEnvelope
    set?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
    disconnect?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
    delete?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
    connect?: ExceptionTicketWhereUniqueInput | ExceptionTicketWhereUniqueInput[]
    update?: ExceptionTicketUpdateWithWhereUniqueWithoutWaybillInput | ExceptionTicketUpdateWithWhereUniqueWithoutWaybillInput[]
    updateMany?: ExceptionTicketUpdateManyWithWhereWithoutWaybillInput | ExceptionTicketUpdateManyWithWhereWithoutWaybillInput[]
    deleteMany?: ExceptionTicketScalarWhereInput | ExceptionTicketScalarWhereInput[]
  }

  export type ScanRecordUncheckedUpdateManyWithoutWaybillNestedInput = {
    create?: XOR<ScanRecordCreateWithoutWaybillInput, ScanRecordUncheckedCreateWithoutWaybillInput> | ScanRecordCreateWithoutWaybillInput[] | ScanRecordUncheckedCreateWithoutWaybillInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutWaybillInput | ScanRecordCreateOrConnectWithoutWaybillInput[]
    upsert?: ScanRecordUpsertWithWhereUniqueWithoutWaybillInput | ScanRecordUpsertWithWhereUniqueWithoutWaybillInput[]
    createMany?: ScanRecordCreateManyWaybillInputEnvelope
    set?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    disconnect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    delete?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    update?: ScanRecordUpdateWithWhereUniqueWithoutWaybillInput | ScanRecordUpdateWithWhereUniqueWithoutWaybillInput[]
    updateMany?: ScanRecordUpdateManyWithWhereWithoutWaybillInput | ScanRecordUpdateManyWithWhereWithoutWaybillInput[]
    deleteMany?: ScanRecordScalarWhereInput | ScanRecordScalarWhereInput[]
  }

  export type WaybillSnapshotCreateNestedOneWithoutScanRecordsInput = {
    create?: XOR<WaybillSnapshotCreateWithoutScanRecordsInput, WaybillSnapshotUncheckedCreateWithoutScanRecordsInput>
    connectOrCreate?: WaybillSnapshotCreateOrConnectWithoutScanRecordsInput
    connect?: WaybillSnapshotWhereUniqueInput
  }

  export type ExceptionTicketCreateNestedOneWithoutScanRecordsInput = {
    create?: XOR<ExceptionTicketCreateWithoutScanRecordsInput, ExceptionTicketUncheckedCreateWithoutScanRecordsInput>
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutScanRecordsInput
    connect?: ExceptionTicketWhereUniqueInput
  }

  export type QcRuleCreateNestedOneWithoutScanRecordsInput = {
    create?: XOR<QcRuleCreateWithoutScanRecordsInput, QcRuleUncheckedCreateWithoutScanRecordsInput>
    connectOrCreate?: QcRuleCreateOrConnectWithoutScanRecordsInput
    connect?: QcRuleWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type WaybillSnapshotUpdateOneRequiredWithoutScanRecordsNestedInput = {
    create?: XOR<WaybillSnapshotCreateWithoutScanRecordsInput, WaybillSnapshotUncheckedCreateWithoutScanRecordsInput>
    connectOrCreate?: WaybillSnapshotCreateOrConnectWithoutScanRecordsInput
    upsert?: WaybillSnapshotUpsertWithoutScanRecordsInput
    connect?: WaybillSnapshotWhereUniqueInput
    update?: XOR<XOR<WaybillSnapshotUpdateToOneWithWhereWithoutScanRecordsInput, WaybillSnapshotUpdateWithoutScanRecordsInput>, WaybillSnapshotUncheckedUpdateWithoutScanRecordsInput>
  }

  export type ExceptionTicketUpdateOneWithoutScanRecordsNestedInput = {
    create?: XOR<ExceptionTicketCreateWithoutScanRecordsInput, ExceptionTicketUncheckedCreateWithoutScanRecordsInput>
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutScanRecordsInput
    upsert?: ExceptionTicketUpsertWithoutScanRecordsInput
    disconnect?: ExceptionTicketWhereInput | boolean
    delete?: ExceptionTicketWhereInput | boolean
    connect?: ExceptionTicketWhereUniqueInput
    update?: XOR<XOR<ExceptionTicketUpdateToOneWithWhereWithoutScanRecordsInput, ExceptionTicketUpdateWithoutScanRecordsInput>, ExceptionTicketUncheckedUpdateWithoutScanRecordsInput>
  }

  export type QcRuleUpdateOneWithoutScanRecordsNestedInput = {
    create?: XOR<QcRuleCreateWithoutScanRecordsInput, QcRuleUncheckedCreateWithoutScanRecordsInput>
    connectOrCreate?: QcRuleCreateOrConnectWithoutScanRecordsInput
    upsert?: QcRuleUpsertWithoutScanRecordsInput
    disconnect?: QcRuleWhereInput | boolean
    delete?: QcRuleWhereInput | boolean
    connect?: QcRuleWhereUniqueInput
    update?: XOR<XOR<QcRuleUpdateToOneWithWhereWithoutScanRecordsInput, QcRuleUpdateWithoutScanRecordsInput>, QcRuleUncheckedUpdateWithoutScanRecordsInput>
  }

  export type ScanRecordCreateNestedManyWithoutRuleInput = {
    create?: XOR<ScanRecordCreateWithoutRuleInput, ScanRecordUncheckedCreateWithoutRuleInput> | ScanRecordCreateWithoutRuleInput[] | ScanRecordUncheckedCreateWithoutRuleInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutRuleInput | ScanRecordCreateOrConnectWithoutRuleInput[]
    createMany?: ScanRecordCreateManyRuleInputEnvelope
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
  }

  export type ScanRecordUncheckedCreateNestedManyWithoutRuleInput = {
    create?: XOR<ScanRecordCreateWithoutRuleInput, ScanRecordUncheckedCreateWithoutRuleInput> | ScanRecordCreateWithoutRuleInput[] | ScanRecordUncheckedCreateWithoutRuleInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutRuleInput | ScanRecordCreateOrConnectWithoutRuleInput[]
    createMany?: ScanRecordCreateManyRuleInputEnvelope
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type ScanRecordUpdateManyWithoutRuleNestedInput = {
    create?: XOR<ScanRecordCreateWithoutRuleInput, ScanRecordUncheckedCreateWithoutRuleInput> | ScanRecordCreateWithoutRuleInput[] | ScanRecordUncheckedCreateWithoutRuleInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutRuleInput | ScanRecordCreateOrConnectWithoutRuleInput[]
    upsert?: ScanRecordUpsertWithWhereUniqueWithoutRuleInput | ScanRecordUpsertWithWhereUniqueWithoutRuleInput[]
    createMany?: ScanRecordCreateManyRuleInputEnvelope
    set?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    disconnect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    delete?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    update?: ScanRecordUpdateWithWhereUniqueWithoutRuleInput | ScanRecordUpdateWithWhereUniqueWithoutRuleInput[]
    updateMany?: ScanRecordUpdateManyWithWhereWithoutRuleInput | ScanRecordUpdateManyWithWhereWithoutRuleInput[]
    deleteMany?: ScanRecordScalarWhereInput | ScanRecordScalarWhereInput[]
  }

  export type ScanRecordUncheckedUpdateManyWithoutRuleNestedInput = {
    create?: XOR<ScanRecordCreateWithoutRuleInput, ScanRecordUncheckedCreateWithoutRuleInput> | ScanRecordCreateWithoutRuleInput[] | ScanRecordUncheckedCreateWithoutRuleInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutRuleInput | ScanRecordCreateOrConnectWithoutRuleInput[]
    upsert?: ScanRecordUpsertWithWhereUniqueWithoutRuleInput | ScanRecordUpsertWithWhereUniqueWithoutRuleInput[]
    createMany?: ScanRecordCreateManyRuleInputEnvelope
    set?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    disconnect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    delete?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    update?: ScanRecordUpdateWithWhereUniqueWithoutRuleInput | ScanRecordUpdateWithWhereUniqueWithoutRuleInput[]
    updateMany?: ScanRecordUpdateManyWithWhereWithoutRuleInput | ScanRecordUpdateManyWithWhereWithoutRuleInput[]
    deleteMany?: ScanRecordScalarWhereInput | ScanRecordScalarWhereInput[]
  }

  export type WaybillSnapshotCreateNestedOneWithoutTicketsInput = {
    create?: XOR<WaybillSnapshotCreateWithoutTicketsInput, WaybillSnapshotUncheckedCreateWithoutTicketsInput>
    connectOrCreate?: WaybillSnapshotCreateOrConnectWithoutTicketsInput
    connect?: WaybillSnapshotWhereUniqueInput
  }

  export type ScanRecordCreateNestedManyWithoutTicketInput = {
    create?: XOR<ScanRecordCreateWithoutTicketInput, ScanRecordUncheckedCreateWithoutTicketInput> | ScanRecordCreateWithoutTicketInput[] | ScanRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutTicketInput | ScanRecordCreateOrConnectWithoutTicketInput[]
    createMany?: ScanRecordCreateManyTicketInputEnvelope
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
  }

  export type ApprovalRecordCreateNestedManyWithoutTicketInput = {
    create?: XOR<ApprovalRecordCreateWithoutTicketInput, ApprovalRecordUncheckedCreateWithoutTicketInput> | ApprovalRecordCreateWithoutTicketInput[] | ApprovalRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: ApprovalRecordCreateOrConnectWithoutTicketInput | ApprovalRecordCreateOrConnectWithoutTicketInput[]
    createMany?: ApprovalRecordCreateManyTicketInputEnvelope
    connect?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
  }

  export type PayoutRecordCreateNestedManyWithoutTicketInput = {
    create?: XOR<PayoutRecordCreateWithoutTicketInput, PayoutRecordUncheckedCreateWithoutTicketInput> | PayoutRecordCreateWithoutTicketInput[] | PayoutRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: PayoutRecordCreateOrConnectWithoutTicketInput | PayoutRecordCreateOrConnectWithoutTicketInput[]
    createMany?: PayoutRecordCreateManyTicketInputEnvelope
    connect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
  }

  export type InventoryRecordCreateNestedManyWithoutTicketInput = {
    create?: XOR<InventoryRecordCreateWithoutTicketInput, InventoryRecordUncheckedCreateWithoutTicketInput> | InventoryRecordCreateWithoutTicketInput[] | InventoryRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: InventoryRecordCreateOrConnectWithoutTicketInput | InventoryRecordCreateOrConnectWithoutTicketInput[]
    createMany?: InventoryRecordCreateManyTicketInputEnvelope
    connect?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
  }

  export type ScanRecordUncheckedCreateNestedManyWithoutTicketInput = {
    create?: XOR<ScanRecordCreateWithoutTicketInput, ScanRecordUncheckedCreateWithoutTicketInput> | ScanRecordCreateWithoutTicketInput[] | ScanRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutTicketInput | ScanRecordCreateOrConnectWithoutTicketInput[]
    createMany?: ScanRecordCreateManyTicketInputEnvelope
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
  }

  export type ApprovalRecordUncheckedCreateNestedManyWithoutTicketInput = {
    create?: XOR<ApprovalRecordCreateWithoutTicketInput, ApprovalRecordUncheckedCreateWithoutTicketInput> | ApprovalRecordCreateWithoutTicketInput[] | ApprovalRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: ApprovalRecordCreateOrConnectWithoutTicketInput | ApprovalRecordCreateOrConnectWithoutTicketInput[]
    createMany?: ApprovalRecordCreateManyTicketInputEnvelope
    connect?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
  }

  export type PayoutRecordUncheckedCreateNestedManyWithoutTicketInput = {
    create?: XOR<PayoutRecordCreateWithoutTicketInput, PayoutRecordUncheckedCreateWithoutTicketInput> | PayoutRecordCreateWithoutTicketInput[] | PayoutRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: PayoutRecordCreateOrConnectWithoutTicketInput | PayoutRecordCreateOrConnectWithoutTicketInput[]
    createMany?: PayoutRecordCreateManyTicketInputEnvelope
    connect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
  }

  export type InventoryRecordUncheckedCreateNestedManyWithoutTicketInput = {
    create?: XOR<InventoryRecordCreateWithoutTicketInput, InventoryRecordUncheckedCreateWithoutTicketInput> | InventoryRecordCreateWithoutTicketInput[] | InventoryRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: InventoryRecordCreateOrConnectWithoutTicketInput | InventoryRecordCreateOrConnectWithoutTicketInput[]
    createMany?: InventoryRecordCreateManyTicketInputEnvelope
    connect?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
  }

  export type WaybillSnapshotUpdateOneRequiredWithoutTicketsNestedInput = {
    create?: XOR<WaybillSnapshotCreateWithoutTicketsInput, WaybillSnapshotUncheckedCreateWithoutTicketsInput>
    connectOrCreate?: WaybillSnapshotCreateOrConnectWithoutTicketsInput
    upsert?: WaybillSnapshotUpsertWithoutTicketsInput
    connect?: WaybillSnapshotWhereUniqueInput
    update?: XOR<XOR<WaybillSnapshotUpdateToOneWithWhereWithoutTicketsInput, WaybillSnapshotUpdateWithoutTicketsInput>, WaybillSnapshotUncheckedUpdateWithoutTicketsInput>
  }

  export type ScanRecordUpdateManyWithoutTicketNestedInput = {
    create?: XOR<ScanRecordCreateWithoutTicketInput, ScanRecordUncheckedCreateWithoutTicketInput> | ScanRecordCreateWithoutTicketInput[] | ScanRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutTicketInput | ScanRecordCreateOrConnectWithoutTicketInput[]
    upsert?: ScanRecordUpsertWithWhereUniqueWithoutTicketInput | ScanRecordUpsertWithWhereUniqueWithoutTicketInput[]
    createMany?: ScanRecordCreateManyTicketInputEnvelope
    set?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    disconnect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    delete?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    update?: ScanRecordUpdateWithWhereUniqueWithoutTicketInput | ScanRecordUpdateWithWhereUniqueWithoutTicketInput[]
    updateMany?: ScanRecordUpdateManyWithWhereWithoutTicketInput | ScanRecordUpdateManyWithWhereWithoutTicketInput[]
    deleteMany?: ScanRecordScalarWhereInput | ScanRecordScalarWhereInput[]
  }

  export type ApprovalRecordUpdateManyWithoutTicketNestedInput = {
    create?: XOR<ApprovalRecordCreateWithoutTicketInput, ApprovalRecordUncheckedCreateWithoutTicketInput> | ApprovalRecordCreateWithoutTicketInput[] | ApprovalRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: ApprovalRecordCreateOrConnectWithoutTicketInput | ApprovalRecordCreateOrConnectWithoutTicketInput[]
    upsert?: ApprovalRecordUpsertWithWhereUniqueWithoutTicketInput | ApprovalRecordUpsertWithWhereUniqueWithoutTicketInput[]
    createMany?: ApprovalRecordCreateManyTicketInputEnvelope
    set?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
    disconnect?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
    delete?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
    connect?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
    update?: ApprovalRecordUpdateWithWhereUniqueWithoutTicketInput | ApprovalRecordUpdateWithWhereUniqueWithoutTicketInput[]
    updateMany?: ApprovalRecordUpdateManyWithWhereWithoutTicketInput | ApprovalRecordUpdateManyWithWhereWithoutTicketInput[]
    deleteMany?: ApprovalRecordScalarWhereInput | ApprovalRecordScalarWhereInput[]
  }

  export type PayoutRecordUpdateManyWithoutTicketNestedInput = {
    create?: XOR<PayoutRecordCreateWithoutTicketInput, PayoutRecordUncheckedCreateWithoutTicketInput> | PayoutRecordCreateWithoutTicketInput[] | PayoutRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: PayoutRecordCreateOrConnectWithoutTicketInput | PayoutRecordCreateOrConnectWithoutTicketInput[]
    upsert?: PayoutRecordUpsertWithWhereUniqueWithoutTicketInput | PayoutRecordUpsertWithWhereUniqueWithoutTicketInput[]
    createMany?: PayoutRecordCreateManyTicketInputEnvelope
    set?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    disconnect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    delete?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    connect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    update?: PayoutRecordUpdateWithWhereUniqueWithoutTicketInput | PayoutRecordUpdateWithWhereUniqueWithoutTicketInput[]
    updateMany?: PayoutRecordUpdateManyWithWhereWithoutTicketInput | PayoutRecordUpdateManyWithWhereWithoutTicketInput[]
    deleteMany?: PayoutRecordScalarWhereInput | PayoutRecordScalarWhereInput[]
  }

  export type InventoryRecordUpdateManyWithoutTicketNestedInput = {
    create?: XOR<InventoryRecordCreateWithoutTicketInput, InventoryRecordUncheckedCreateWithoutTicketInput> | InventoryRecordCreateWithoutTicketInput[] | InventoryRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: InventoryRecordCreateOrConnectWithoutTicketInput | InventoryRecordCreateOrConnectWithoutTicketInput[]
    upsert?: InventoryRecordUpsertWithWhereUniqueWithoutTicketInput | InventoryRecordUpsertWithWhereUniqueWithoutTicketInput[]
    createMany?: InventoryRecordCreateManyTicketInputEnvelope
    set?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
    disconnect?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
    delete?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
    connect?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
    update?: InventoryRecordUpdateWithWhereUniqueWithoutTicketInput | InventoryRecordUpdateWithWhereUniqueWithoutTicketInput[]
    updateMany?: InventoryRecordUpdateManyWithWhereWithoutTicketInput | InventoryRecordUpdateManyWithWhereWithoutTicketInput[]
    deleteMany?: InventoryRecordScalarWhereInput | InventoryRecordScalarWhereInput[]
  }

  export type ScanRecordUncheckedUpdateManyWithoutTicketNestedInput = {
    create?: XOR<ScanRecordCreateWithoutTicketInput, ScanRecordUncheckedCreateWithoutTicketInput> | ScanRecordCreateWithoutTicketInput[] | ScanRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: ScanRecordCreateOrConnectWithoutTicketInput | ScanRecordCreateOrConnectWithoutTicketInput[]
    upsert?: ScanRecordUpsertWithWhereUniqueWithoutTicketInput | ScanRecordUpsertWithWhereUniqueWithoutTicketInput[]
    createMany?: ScanRecordCreateManyTicketInputEnvelope
    set?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    disconnect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    delete?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    connect?: ScanRecordWhereUniqueInput | ScanRecordWhereUniqueInput[]
    update?: ScanRecordUpdateWithWhereUniqueWithoutTicketInput | ScanRecordUpdateWithWhereUniqueWithoutTicketInput[]
    updateMany?: ScanRecordUpdateManyWithWhereWithoutTicketInput | ScanRecordUpdateManyWithWhereWithoutTicketInput[]
    deleteMany?: ScanRecordScalarWhereInput | ScanRecordScalarWhereInput[]
  }

  export type ApprovalRecordUncheckedUpdateManyWithoutTicketNestedInput = {
    create?: XOR<ApprovalRecordCreateWithoutTicketInput, ApprovalRecordUncheckedCreateWithoutTicketInput> | ApprovalRecordCreateWithoutTicketInput[] | ApprovalRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: ApprovalRecordCreateOrConnectWithoutTicketInput | ApprovalRecordCreateOrConnectWithoutTicketInput[]
    upsert?: ApprovalRecordUpsertWithWhereUniqueWithoutTicketInput | ApprovalRecordUpsertWithWhereUniqueWithoutTicketInput[]
    createMany?: ApprovalRecordCreateManyTicketInputEnvelope
    set?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
    disconnect?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
    delete?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
    connect?: ApprovalRecordWhereUniqueInput | ApprovalRecordWhereUniqueInput[]
    update?: ApprovalRecordUpdateWithWhereUniqueWithoutTicketInput | ApprovalRecordUpdateWithWhereUniqueWithoutTicketInput[]
    updateMany?: ApprovalRecordUpdateManyWithWhereWithoutTicketInput | ApprovalRecordUpdateManyWithWhereWithoutTicketInput[]
    deleteMany?: ApprovalRecordScalarWhereInput | ApprovalRecordScalarWhereInput[]
  }

  export type PayoutRecordUncheckedUpdateManyWithoutTicketNestedInput = {
    create?: XOR<PayoutRecordCreateWithoutTicketInput, PayoutRecordUncheckedCreateWithoutTicketInput> | PayoutRecordCreateWithoutTicketInput[] | PayoutRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: PayoutRecordCreateOrConnectWithoutTicketInput | PayoutRecordCreateOrConnectWithoutTicketInput[]
    upsert?: PayoutRecordUpsertWithWhereUniqueWithoutTicketInput | PayoutRecordUpsertWithWhereUniqueWithoutTicketInput[]
    createMany?: PayoutRecordCreateManyTicketInputEnvelope
    set?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    disconnect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    delete?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    connect?: PayoutRecordWhereUniqueInput | PayoutRecordWhereUniqueInput[]
    update?: PayoutRecordUpdateWithWhereUniqueWithoutTicketInput | PayoutRecordUpdateWithWhereUniqueWithoutTicketInput[]
    updateMany?: PayoutRecordUpdateManyWithWhereWithoutTicketInput | PayoutRecordUpdateManyWithWhereWithoutTicketInput[]
    deleteMany?: PayoutRecordScalarWhereInput | PayoutRecordScalarWhereInput[]
  }

  export type InventoryRecordUncheckedUpdateManyWithoutTicketNestedInput = {
    create?: XOR<InventoryRecordCreateWithoutTicketInput, InventoryRecordUncheckedCreateWithoutTicketInput> | InventoryRecordCreateWithoutTicketInput[] | InventoryRecordUncheckedCreateWithoutTicketInput[]
    connectOrCreate?: InventoryRecordCreateOrConnectWithoutTicketInput | InventoryRecordCreateOrConnectWithoutTicketInput[]
    upsert?: InventoryRecordUpsertWithWhereUniqueWithoutTicketInput | InventoryRecordUpsertWithWhereUniqueWithoutTicketInput[]
    createMany?: InventoryRecordCreateManyTicketInputEnvelope
    set?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
    disconnect?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
    delete?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
    connect?: InventoryRecordWhereUniqueInput | InventoryRecordWhereUniqueInput[]
    update?: InventoryRecordUpdateWithWhereUniqueWithoutTicketInput | InventoryRecordUpdateWithWhereUniqueWithoutTicketInput[]
    updateMany?: InventoryRecordUpdateManyWithWhereWithoutTicketInput | InventoryRecordUpdateManyWithWhereWithoutTicketInput[]
    deleteMany?: InventoryRecordScalarWhereInput | InventoryRecordScalarWhereInput[]
  }

  export type ExceptionTicketCreateNestedOneWithoutApprovalsInput = {
    create?: XOR<ExceptionTicketCreateWithoutApprovalsInput, ExceptionTicketUncheckedCreateWithoutApprovalsInput>
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutApprovalsInput
    connect?: ExceptionTicketWhereUniqueInput
  }

  export type ExceptionTicketUpdateOneRequiredWithoutApprovalsNestedInput = {
    create?: XOR<ExceptionTicketCreateWithoutApprovalsInput, ExceptionTicketUncheckedCreateWithoutApprovalsInput>
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutApprovalsInput
    upsert?: ExceptionTicketUpsertWithoutApprovalsInput
    connect?: ExceptionTicketWhereUniqueInput
    update?: XOR<XOR<ExceptionTicketUpdateToOneWithWhereWithoutApprovalsInput, ExceptionTicketUpdateWithoutApprovalsInput>, ExceptionTicketUncheckedUpdateWithoutApprovalsInput>
  }

  export type ExceptionTicketCreateNestedOneWithoutPayoutsInput = {
    create?: XOR<ExceptionTicketCreateWithoutPayoutsInput, ExceptionTicketUncheckedCreateWithoutPayoutsInput>
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutPayoutsInput
    connect?: ExceptionTicketWhereUniqueInput
  }

  export type ExceptionTicketUpdateOneRequiredWithoutPayoutsNestedInput = {
    create?: XOR<ExceptionTicketCreateWithoutPayoutsInput, ExceptionTicketUncheckedCreateWithoutPayoutsInput>
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutPayoutsInput
    upsert?: ExceptionTicketUpsertWithoutPayoutsInput
    connect?: ExceptionTicketWhereUniqueInput
    update?: XOR<XOR<ExceptionTicketUpdateToOneWithWhereWithoutPayoutsInput, ExceptionTicketUpdateWithoutPayoutsInput>, ExceptionTicketUncheckedUpdateWithoutPayoutsInput>
  }

  export type ExceptionTicketCreateNestedOneWithoutInventoryLogsInput = {
    create?: XOR<ExceptionTicketCreateWithoutInventoryLogsInput, ExceptionTicketUncheckedCreateWithoutInventoryLogsInput>
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutInventoryLogsInput
    connect?: ExceptionTicketWhereUniqueInput
  }

  export type ExceptionTicketUpdateOneWithoutInventoryLogsNestedInput = {
    create?: XOR<ExceptionTicketCreateWithoutInventoryLogsInput, ExceptionTicketUncheckedCreateWithoutInventoryLogsInput>
    connectOrCreate?: ExceptionTicketCreateOrConnectWithoutInventoryLogsInput
    upsert?: ExceptionTicketUpsertWithoutInventoryLogsInput
    disconnect?: ExceptionTicketWhereInput | boolean
    delete?: ExceptionTicketWhereInput | boolean
    connect?: ExceptionTicketWhereUniqueInput
    update?: XOR<XOR<ExceptionTicketUpdateToOneWithWhereWithoutInventoryLogsInput, ExceptionTicketUpdateWithoutInventoryLogsInput>, ExceptionTicketUncheckedUpdateWithoutInventoryLogsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type ExceptionTicketCreateWithoutWaybillInput = {
    id?: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    scanRecords?: ScanRecordCreateNestedManyWithoutTicketInput
    approvals?: ApprovalRecordCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketUncheckedCreateWithoutWaybillInput = {
    id?: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    scanRecords?: ScanRecordUncheckedCreateNestedManyWithoutTicketInput
    approvals?: ApprovalRecordUncheckedCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordUncheckedCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordUncheckedCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketCreateOrConnectWithoutWaybillInput = {
    where: ExceptionTicketWhereUniqueInput
    create: XOR<ExceptionTicketCreateWithoutWaybillInput, ExceptionTicketUncheckedCreateWithoutWaybillInput>
  }

  export type ExceptionTicketCreateManyWaybillInputEnvelope = {
    data: ExceptionTicketCreateManyWaybillInput | ExceptionTicketCreateManyWaybillInput[]
    skipDuplicates?: boolean
  }

  export type ScanRecordCreateWithoutWaybillInput = {
    id?: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    remark?: string | null
    ticket?: ExceptionTicketCreateNestedOneWithoutScanRecordsInput
    rule?: QcRuleCreateNestedOneWithoutScanRecordsInput
  }

  export type ScanRecordUncheckedCreateWithoutWaybillInput = {
    id?: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    ruleId?: string | null
    ticketId?: string | null
    remark?: string | null
  }

  export type ScanRecordCreateOrConnectWithoutWaybillInput = {
    where: ScanRecordWhereUniqueInput
    create: XOR<ScanRecordCreateWithoutWaybillInput, ScanRecordUncheckedCreateWithoutWaybillInput>
  }

  export type ScanRecordCreateManyWaybillInputEnvelope = {
    data: ScanRecordCreateManyWaybillInput | ScanRecordCreateManyWaybillInput[]
    skipDuplicates?: boolean
  }

  export type ExceptionTicketUpsertWithWhereUniqueWithoutWaybillInput = {
    where: ExceptionTicketWhereUniqueInput
    update: XOR<ExceptionTicketUpdateWithoutWaybillInput, ExceptionTicketUncheckedUpdateWithoutWaybillInput>
    create: XOR<ExceptionTicketCreateWithoutWaybillInput, ExceptionTicketUncheckedCreateWithoutWaybillInput>
  }

  export type ExceptionTicketUpdateWithWhereUniqueWithoutWaybillInput = {
    where: ExceptionTicketWhereUniqueInput
    data: XOR<ExceptionTicketUpdateWithoutWaybillInput, ExceptionTicketUncheckedUpdateWithoutWaybillInput>
  }

  export type ExceptionTicketUpdateManyWithWhereWithoutWaybillInput = {
    where: ExceptionTicketScalarWhereInput
    data: XOR<ExceptionTicketUpdateManyMutationInput, ExceptionTicketUncheckedUpdateManyWithoutWaybillInput>
  }

  export type ExceptionTicketScalarWhereInput = {
    AND?: ExceptionTicketScalarWhereInput | ExceptionTicketScalarWhereInput[]
    OR?: ExceptionTicketScalarWhereInput[]
    NOT?: ExceptionTicketScalarWhereInput | ExceptionTicketScalarWhereInput[]
    id?: StringFilter<"ExceptionTicket"> | string
    waybillId?: StringFilter<"ExceptionTicket"> | string
    source?: StringFilter<"ExceptionTicket"> | string
    type?: StringFilter<"ExceptionTicket"> | string
    status?: StringFilter<"ExceptionTicket"> | string
    submitter?: StringFilter<"ExceptionTicket"> | string
    submitTime?: DateTimeFilter<"ExceptionTicket"> | Date | string
    resubmitCount?: IntFilter<"ExceptionTicket"> | number
    version?: IntFilter<"ExceptionTicket"> | number
    description?: StringNullableFilter<"ExceptionTicket"> | string | null
    createdAt?: DateTimeFilter<"ExceptionTicket"> | Date | string
    updatedAt?: DateTimeFilter<"ExceptionTicket"> | Date | string
  }

  export type ScanRecordUpsertWithWhereUniqueWithoutWaybillInput = {
    where: ScanRecordWhereUniqueInput
    update: XOR<ScanRecordUpdateWithoutWaybillInput, ScanRecordUncheckedUpdateWithoutWaybillInput>
    create: XOR<ScanRecordCreateWithoutWaybillInput, ScanRecordUncheckedCreateWithoutWaybillInput>
  }

  export type ScanRecordUpdateWithWhereUniqueWithoutWaybillInput = {
    where: ScanRecordWhereUniqueInput
    data: XOR<ScanRecordUpdateWithoutWaybillInput, ScanRecordUncheckedUpdateWithoutWaybillInput>
  }

  export type ScanRecordUpdateManyWithWhereWithoutWaybillInput = {
    where: ScanRecordScalarWhereInput
    data: XOR<ScanRecordUpdateManyMutationInput, ScanRecordUncheckedUpdateManyWithoutWaybillInput>
  }

  export type ScanRecordScalarWhereInput = {
    AND?: ScanRecordScalarWhereInput | ScanRecordScalarWhereInput[]
    OR?: ScanRecordScalarWhereInput[]
    NOT?: ScanRecordScalarWhereInput | ScanRecordScalarWhereInput[]
    id?: StringFilter<"ScanRecord"> | string
    waybillId?: StringFilter<"ScanRecord"> | string
    skuCode?: StringFilter<"ScanRecord"> | string
    skuName?: StringFilter<"ScanRecord"> | string
    quantity?: IntFilter<"ScanRecord"> | number
    operator?: StringFilter<"ScanRecord"> | string
    scanTime?: DateTimeFilter<"ScanRecord"> | Date | string
    result?: StringFilter<"ScanRecord"> | string
    qcStatus?: StringFilter<"ScanRecord"> | string
    ruleId?: StringNullableFilter<"ScanRecord"> | string | null
    ticketId?: StringNullableFilter<"ScanRecord"> | string | null
    remark?: StringNullableFilter<"ScanRecord"> | string | null
  }

  export type WaybillSnapshotCreateWithoutScanRecordsInput = {
    id: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    amount?: Decimal | DecimalJsLike | number | string
    syncTime?: Date | string
    tickets?: ExceptionTicketCreateNestedManyWithoutWaybillInput
  }

  export type WaybillSnapshotUncheckedCreateWithoutScanRecordsInput = {
    id: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    amount?: Decimal | DecimalJsLike | number | string
    syncTime?: Date | string
    tickets?: ExceptionTicketUncheckedCreateNestedManyWithoutWaybillInput
  }

  export type WaybillSnapshotCreateOrConnectWithoutScanRecordsInput = {
    where: WaybillSnapshotWhereUniqueInput
    create: XOR<WaybillSnapshotCreateWithoutScanRecordsInput, WaybillSnapshotUncheckedCreateWithoutScanRecordsInput>
  }

  export type ExceptionTicketCreateWithoutScanRecordsInput = {
    id?: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    waybill: WaybillSnapshotCreateNestedOneWithoutTicketsInput
    approvals?: ApprovalRecordCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketUncheckedCreateWithoutScanRecordsInput = {
    id?: string
    waybillId: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    approvals?: ApprovalRecordUncheckedCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordUncheckedCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordUncheckedCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketCreateOrConnectWithoutScanRecordsInput = {
    where: ExceptionTicketWhereUniqueInput
    create: XOR<ExceptionTicketCreateWithoutScanRecordsInput, ExceptionTicketUncheckedCreateWithoutScanRecordsInput>
  }

  export type QcRuleCreateWithoutScanRecordsInput = {
    id?: string
    ruleName: string
    conditionType: string
    threshold: string
    severity: string
    autoTicket?: boolean
    initApprovalLevel?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type QcRuleUncheckedCreateWithoutScanRecordsInput = {
    id?: string
    ruleName: string
    conditionType: string
    threshold: string
    severity: string
    autoTicket?: boolean
    initApprovalLevel?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type QcRuleCreateOrConnectWithoutScanRecordsInput = {
    where: QcRuleWhereUniqueInput
    create: XOR<QcRuleCreateWithoutScanRecordsInput, QcRuleUncheckedCreateWithoutScanRecordsInput>
  }

  export type WaybillSnapshotUpsertWithoutScanRecordsInput = {
    update: XOR<WaybillSnapshotUpdateWithoutScanRecordsInput, WaybillSnapshotUncheckedUpdateWithoutScanRecordsInput>
    create: XOR<WaybillSnapshotCreateWithoutScanRecordsInput, WaybillSnapshotUncheckedCreateWithoutScanRecordsInput>
    where?: WaybillSnapshotWhereInput
  }

  export type WaybillSnapshotUpdateToOneWithWhereWithoutScanRecordsInput = {
    where?: WaybillSnapshotWhereInput
    data: XOR<WaybillSnapshotUpdateWithoutScanRecordsInput, WaybillSnapshotUncheckedUpdateWithoutScanRecordsInput>
  }

  export type WaybillSnapshotUpdateWithoutScanRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFieldUpdateOperationsInput | Date | string
    tickets?: ExceptionTicketUpdateManyWithoutWaybillNestedInput
  }

  export type WaybillSnapshotUncheckedUpdateWithoutScanRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFieldUpdateOperationsInput | Date | string
    tickets?: ExceptionTicketUncheckedUpdateManyWithoutWaybillNestedInput
  }

  export type ExceptionTicketUpsertWithoutScanRecordsInput = {
    update: XOR<ExceptionTicketUpdateWithoutScanRecordsInput, ExceptionTicketUncheckedUpdateWithoutScanRecordsInput>
    create: XOR<ExceptionTicketCreateWithoutScanRecordsInput, ExceptionTicketUncheckedCreateWithoutScanRecordsInput>
    where?: ExceptionTicketWhereInput
  }

  export type ExceptionTicketUpdateToOneWithWhereWithoutScanRecordsInput = {
    where?: ExceptionTicketWhereInput
    data: XOR<ExceptionTicketUpdateWithoutScanRecordsInput, ExceptionTicketUncheckedUpdateWithoutScanRecordsInput>
  }

  export type ExceptionTicketUpdateWithoutScanRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    waybill?: WaybillSnapshotUpdateOneRequiredWithoutTicketsNestedInput
    approvals?: ApprovalRecordUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketUncheckedUpdateWithoutScanRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    approvals?: ApprovalRecordUncheckedUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUncheckedUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUncheckedUpdateManyWithoutTicketNestedInput
  }

  export type QcRuleUpsertWithoutScanRecordsInput = {
    update: XOR<QcRuleUpdateWithoutScanRecordsInput, QcRuleUncheckedUpdateWithoutScanRecordsInput>
    create: XOR<QcRuleCreateWithoutScanRecordsInput, QcRuleUncheckedCreateWithoutScanRecordsInput>
    where?: QcRuleWhereInput
  }

  export type QcRuleUpdateToOneWithWhereWithoutScanRecordsInput = {
    where?: QcRuleWhereInput
    data: XOR<QcRuleUpdateWithoutScanRecordsInput, QcRuleUncheckedUpdateWithoutScanRecordsInput>
  }

  export type QcRuleUpdateWithoutScanRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleName?: StringFieldUpdateOperationsInput | string
    conditionType?: StringFieldUpdateOperationsInput | string
    threshold?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    autoTicket?: BoolFieldUpdateOperationsInput | boolean
    initApprovalLevel?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QcRuleUncheckedUpdateWithoutScanRecordsInput = {
    id?: StringFieldUpdateOperationsInput | string
    ruleName?: StringFieldUpdateOperationsInput | string
    conditionType?: StringFieldUpdateOperationsInput | string
    threshold?: StringFieldUpdateOperationsInput | string
    severity?: StringFieldUpdateOperationsInput | string
    autoTicket?: BoolFieldUpdateOperationsInput | boolean
    initApprovalLevel?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScanRecordCreateWithoutRuleInput = {
    id?: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    remark?: string | null
    waybill: WaybillSnapshotCreateNestedOneWithoutScanRecordsInput
    ticket?: ExceptionTicketCreateNestedOneWithoutScanRecordsInput
  }

  export type ScanRecordUncheckedCreateWithoutRuleInput = {
    id?: string
    waybillId: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    ticketId?: string | null
    remark?: string | null
  }

  export type ScanRecordCreateOrConnectWithoutRuleInput = {
    where: ScanRecordWhereUniqueInput
    create: XOR<ScanRecordCreateWithoutRuleInput, ScanRecordUncheckedCreateWithoutRuleInput>
  }

  export type ScanRecordCreateManyRuleInputEnvelope = {
    data: ScanRecordCreateManyRuleInput | ScanRecordCreateManyRuleInput[]
    skipDuplicates?: boolean
  }

  export type ScanRecordUpsertWithWhereUniqueWithoutRuleInput = {
    where: ScanRecordWhereUniqueInput
    update: XOR<ScanRecordUpdateWithoutRuleInput, ScanRecordUncheckedUpdateWithoutRuleInput>
    create: XOR<ScanRecordCreateWithoutRuleInput, ScanRecordUncheckedCreateWithoutRuleInput>
  }

  export type ScanRecordUpdateWithWhereUniqueWithoutRuleInput = {
    where: ScanRecordWhereUniqueInput
    data: XOR<ScanRecordUpdateWithoutRuleInput, ScanRecordUncheckedUpdateWithoutRuleInput>
  }

  export type ScanRecordUpdateManyWithWhereWithoutRuleInput = {
    where: ScanRecordScalarWhereInput
    data: XOR<ScanRecordUpdateManyMutationInput, ScanRecordUncheckedUpdateManyWithoutRuleInput>
  }

  export type WaybillSnapshotCreateWithoutTicketsInput = {
    id: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    amount?: Decimal | DecimalJsLike | number | string
    syncTime?: Date | string
    scanRecords?: ScanRecordCreateNestedManyWithoutWaybillInput
  }

  export type WaybillSnapshotUncheckedCreateWithoutTicketsInput = {
    id: string
    externalCode?: string | null
    receiverStore?: string | null
    receiverName?: string | null
    receiverPhone?: string | null
    receiverAddress?: string | null
    skuCode?: string | null
    skuName?: string | null
    quantity?: number | null
    amount?: Decimal | DecimalJsLike | number | string
    syncTime?: Date | string
    scanRecords?: ScanRecordUncheckedCreateNestedManyWithoutWaybillInput
  }

  export type WaybillSnapshotCreateOrConnectWithoutTicketsInput = {
    where: WaybillSnapshotWhereUniqueInput
    create: XOR<WaybillSnapshotCreateWithoutTicketsInput, WaybillSnapshotUncheckedCreateWithoutTicketsInput>
  }

  export type ScanRecordCreateWithoutTicketInput = {
    id?: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    remark?: string | null
    waybill: WaybillSnapshotCreateNestedOneWithoutScanRecordsInput
    rule?: QcRuleCreateNestedOneWithoutScanRecordsInput
  }

  export type ScanRecordUncheckedCreateWithoutTicketInput = {
    id?: string
    waybillId: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    ruleId?: string | null
    remark?: string | null
  }

  export type ScanRecordCreateOrConnectWithoutTicketInput = {
    where: ScanRecordWhereUniqueInput
    create: XOR<ScanRecordCreateWithoutTicketInput, ScanRecordUncheckedCreateWithoutTicketInput>
  }

  export type ScanRecordCreateManyTicketInputEnvelope = {
    data: ScanRecordCreateManyTicketInput | ScanRecordCreateManyTicketInput[]
    skipDuplicates?: boolean
  }

  export type ApprovalRecordCreateWithoutTicketInput = {
    id?: string
    approver: string
    level: number
    opinion?: string | null
    result: string
    actionTime?: Date | string
  }

  export type ApprovalRecordUncheckedCreateWithoutTicketInput = {
    id?: string
    approver: string
    level: number
    opinion?: string | null
    result: string
    actionTime?: Date | string
  }

  export type ApprovalRecordCreateOrConnectWithoutTicketInput = {
    where: ApprovalRecordWhereUniqueInput
    create: XOR<ApprovalRecordCreateWithoutTicketInput, ApprovalRecordUncheckedCreateWithoutTicketInput>
  }

  export type ApprovalRecordCreateManyTicketInputEnvelope = {
    data: ApprovalRecordCreateManyTicketInput | ApprovalRecordCreateManyTicketInput[]
    skipDuplicates?: boolean
  }

  export type PayoutRecordCreateWithoutTicketInput = {
    id?: string
    direction: string
    amount: Decimal | DecimalJsLike | number | string
    status?: string
    accountingMethod?: string | null
    createdAt?: Date | string
  }

  export type PayoutRecordUncheckedCreateWithoutTicketInput = {
    id?: string
    direction: string
    amount: Decimal | DecimalJsLike | number | string
    status?: string
    accountingMethod?: string | null
    createdAt?: Date | string
  }

  export type PayoutRecordCreateOrConnectWithoutTicketInput = {
    where: PayoutRecordWhereUniqueInput
    create: XOR<PayoutRecordCreateWithoutTicketInput, PayoutRecordUncheckedCreateWithoutTicketInput>
  }

  export type PayoutRecordCreateManyTicketInputEnvelope = {
    data: PayoutRecordCreateManyTicketInput | PayoutRecordCreateManyTicketInput[]
    skipDuplicates?: boolean
  }

  export type InventoryRecordCreateWithoutTicketInput = {
    id?: string
    skuCode: string
    changeQty: number
    type: string
    createdAt?: Date | string
  }

  export type InventoryRecordUncheckedCreateWithoutTicketInput = {
    id?: string
    skuCode: string
    changeQty: number
    type: string
    createdAt?: Date | string
  }

  export type InventoryRecordCreateOrConnectWithoutTicketInput = {
    where: InventoryRecordWhereUniqueInput
    create: XOR<InventoryRecordCreateWithoutTicketInput, InventoryRecordUncheckedCreateWithoutTicketInput>
  }

  export type InventoryRecordCreateManyTicketInputEnvelope = {
    data: InventoryRecordCreateManyTicketInput | InventoryRecordCreateManyTicketInput[]
    skipDuplicates?: boolean
  }

  export type WaybillSnapshotUpsertWithoutTicketsInput = {
    update: XOR<WaybillSnapshotUpdateWithoutTicketsInput, WaybillSnapshotUncheckedUpdateWithoutTicketsInput>
    create: XOR<WaybillSnapshotCreateWithoutTicketsInput, WaybillSnapshotUncheckedCreateWithoutTicketsInput>
    where?: WaybillSnapshotWhereInput
  }

  export type WaybillSnapshotUpdateToOneWithWhereWithoutTicketsInput = {
    where?: WaybillSnapshotWhereInput
    data: XOR<WaybillSnapshotUpdateWithoutTicketsInput, WaybillSnapshotUncheckedUpdateWithoutTicketsInput>
  }

  export type WaybillSnapshotUpdateWithoutTicketsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUpdateManyWithoutWaybillNestedInput
  }

  export type WaybillSnapshotUncheckedUpdateWithoutTicketsInput = {
    id?: StringFieldUpdateOperationsInput | string
    externalCode?: NullableStringFieldUpdateOperationsInput | string | null
    receiverStore?: NullableStringFieldUpdateOperationsInput | string | null
    receiverName?: NullableStringFieldUpdateOperationsInput | string | null
    receiverPhone?: NullableStringFieldUpdateOperationsInput | string | null
    receiverAddress?: NullableStringFieldUpdateOperationsInput | string | null
    skuCode?: NullableStringFieldUpdateOperationsInput | string | null
    skuName?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: NullableIntFieldUpdateOperationsInput | number | null
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    syncTime?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUncheckedUpdateManyWithoutWaybillNestedInput
  }

  export type ScanRecordUpsertWithWhereUniqueWithoutTicketInput = {
    where: ScanRecordWhereUniqueInput
    update: XOR<ScanRecordUpdateWithoutTicketInput, ScanRecordUncheckedUpdateWithoutTicketInput>
    create: XOR<ScanRecordCreateWithoutTicketInput, ScanRecordUncheckedCreateWithoutTicketInput>
  }

  export type ScanRecordUpdateWithWhereUniqueWithoutTicketInput = {
    where: ScanRecordWhereUniqueInput
    data: XOR<ScanRecordUpdateWithoutTicketInput, ScanRecordUncheckedUpdateWithoutTicketInput>
  }

  export type ScanRecordUpdateManyWithWhereWithoutTicketInput = {
    where: ScanRecordScalarWhereInput
    data: XOR<ScanRecordUpdateManyMutationInput, ScanRecordUncheckedUpdateManyWithoutTicketInput>
  }

  export type ApprovalRecordUpsertWithWhereUniqueWithoutTicketInput = {
    where: ApprovalRecordWhereUniqueInput
    update: XOR<ApprovalRecordUpdateWithoutTicketInput, ApprovalRecordUncheckedUpdateWithoutTicketInput>
    create: XOR<ApprovalRecordCreateWithoutTicketInput, ApprovalRecordUncheckedCreateWithoutTicketInput>
  }

  export type ApprovalRecordUpdateWithWhereUniqueWithoutTicketInput = {
    where: ApprovalRecordWhereUniqueInput
    data: XOR<ApprovalRecordUpdateWithoutTicketInput, ApprovalRecordUncheckedUpdateWithoutTicketInput>
  }

  export type ApprovalRecordUpdateManyWithWhereWithoutTicketInput = {
    where: ApprovalRecordScalarWhereInput
    data: XOR<ApprovalRecordUpdateManyMutationInput, ApprovalRecordUncheckedUpdateManyWithoutTicketInput>
  }

  export type ApprovalRecordScalarWhereInput = {
    AND?: ApprovalRecordScalarWhereInput | ApprovalRecordScalarWhereInput[]
    OR?: ApprovalRecordScalarWhereInput[]
    NOT?: ApprovalRecordScalarWhereInput | ApprovalRecordScalarWhereInput[]
    id?: StringFilter<"ApprovalRecord"> | string
    ticketId?: StringFilter<"ApprovalRecord"> | string
    approver?: StringFilter<"ApprovalRecord"> | string
    level?: IntFilter<"ApprovalRecord"> | number
    opinion?: StringNullableFilter<"ApprovalRecord"> | string | null
    result?: StringFilter<"ApprovalRecord"> | string
    actionTime?: DateTimeFilter<"ApprovalRecord"> | Date | string
  }

  export type PayoutRecordUpsertWithWhereUniqueWithoutTicketInput = {
    where: PayoutRecordWhereUniqueInput
    update: XOR<PayoutRecordUpdateWithoutTicketInput, PayoutRecordUncheckedUpdateWithoutTicketInput>
    create: XOR<PayoutRecordCreateWithoutTicketInput, PayoutRecordUncheckedCreateWithoutTicketInput>
  }

  export type PayoutRecordUpdateWithWhereUniqueWithoutTicketInput = {
    where: PayoutRecordWhereUniqueInput
    data: XOR<PayoutRecordUpdateWithoutTicketInput, PayoutRecordUncheckedUpdateWithoutTicketInput>
  }

  export type PayoutRecordUpdateManyWithWhereWithoutTicketInput = {
    where: PayoutRecordScalarWhereInput
    data: XOR<PayoutRecordUpdateManyMutationInput, PayoutRecordUncheckedUpdateManyWithoutTicketInput>
  }

  export type PayoutRecordScalarWhereInput = {
    AND?: PayoutRecordScalarWhereInput | PayoutRecordScalarWhereInput[]
    OR?: PayoutRecordScalarWhereInput[]
    NOT?: PayoutRecordScalarWhereInput | PayoutRecordScalarWhereInput[]
    id?: StringFilter<"PayoutRecord"> | string
    ticketId?: StringFilter<"PayoutRecord"> | string
    direction?: StringFilter<"PayoutRecord"> | string
    amount?: DecimalFilter<"PayoutRecord"> | Decimal | DecimalJsLike | number | string
    status?: StringFilter<"PayoutRecord"> | string
    accountingMethod?: StringNullableFilter<"PayoutRecord"> | string | null
    createdAt?: DateTimeFilter<"PayoutRecord"> | Date | string
  }

  export type InventoryRecordUpsertWithWhereUniqueWithoutTicketInput = {
    where: InventoryRecordWhereUniqueInput
    update: XOR<InventoryRecordUpdateWithoutTicketInput, InventoryRecordUncheckedUpdateWithoutTicketInput>
    create: XOR<InventoryRecordCreateWithoutTicketInput, InventoryRecordUncheckedCreateWithoutTicketInput>
  }

  export type InventoryRecordUpdateWithWhereUniqueWithoutTicketInput = {
    where: InventoryRecordWhereUniqueInput
    data: XOR<InventoryRecordUpdateWithoutTicketInput, InventoryRecordUncheckedUpdateWithoutTicketInput>
  }

  export type InventoryRecordUpdateManyWithWhereWithoutTicketInput = {
    where: InventoryRecordScalarWhereInput
    data: XOR<InventoryRecordUpdateManyMutationInput, InventoryRecordUncheckedUpdateManyWithoutTicketInput>
  }

  export type InventoryRecordScalarWhereInput = {
    AND?: InventoryRecordScalarWhereInput | InventoryRecordScalarWhereInput[]
    OR?: InventoryRecordScalarWhereInput[]
    NOT?: InventoryRecordScalarWhereInput | InventoryRecordScalarWhereInput[]
    id?: StringFilter<"InventoryRecord"> | string
    ticketId?: StringNullableFilter<"InventoryRecord"> | string | null
    skuCode?: StringFilter<"InventoryRecord"> | string
    changeQty?: IntFilter<"InventoryRecord"> | number
    type?: StringFilter<"InventoryRecord"> | string
    createdAt?: DateTimeFilter<"InventoryRecord"> | Date | string
  }

  export type ExceptionTicketCreateWithoutApprovalsInput = {
    id?: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    waybill: WaybillSnapshotCreateNestedOneWithoutTicketsInput
    scanRecords?: ScanRecordCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketUncheckedCreateWithoutApprovalsInput = {
    id?: string
    waybillId: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    scanRecords?: ScanRecordUncheckedCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordUncheckedCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordUncheckedCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketCreateOrConnectWithoutApprovalsInput = {
    where: ExceptionTicketWhereUniqueInput
    create: XOR<ExceptionTicketCreateWithoutApprovalsInput, ExceptionTicketUncheckedCreateWithoutApprovalsInput>
  }

  export type ExceptionTicketUpsertWithoutApprovalsInput = {
    update: XOR<ExceptionTicketUpdateWithoutApprovalsInput, ExceptionTicketUncheckedUpdateWithoutApprovalsInput>
    create: XOR<ExceptionTicketCreateWithoutApprovalsInput, ExceptionTicketUncheckedCreateWithoutApprovalsInput>
    where?: ExceptionTicketWhereInput
  }

  export type ExceptionTicketUpdateToOneWithWhereWithoutApprovalsInput = {
    where?: ExceptionTicketWhereInput
    data: XOR<ExceptionTicketUpdateWithoutApprovalsInput, ExceptionTicketUncheckedUpdateWithoutApprovalsInput>
  }

  export type ExceptionTicketUpdateWithoutApprovalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    waybill?: WaybillSnapshotUpdateOneRequiredWithoutTicketsNestedInput
    scanRecords?: ScanRecordUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketUncheckedUpdateWithoutApprovalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUncheckedUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUncheckedUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUncheckedUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketCreateWithoutPayoutsInput = {
    id?: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    waybill: WaybillSnapshotCreateNestedOneWithoutTicketsInput
    scanRecords?: ScanRecordCreateNestedManyWithoutTicketInput
    approvals?: ApprovalRecordCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketUncheckedCreateWithoutPayoutsInput = {
    id?: string
    waybillId: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    scanRecords?: ScanRecordUncheckedCreateNestedManyWithoutTicketInput
    approvals?: ApprovalRecordUncheckedCreateNestedManyWithoutTicketInput
    inventoryLogs?: InventoryRecordUncheckedCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketCreateOrConnectWithoutPayoutsInput = {
    where: ExceptionTicketWhereUniqueInput
    create: XOR<ExceptionTicketCreateWithoutPayoutsInput, ExceptionTicketUncheckedCreateWithoutPayoutsInput>
  }

  export type ExceptionTicketUpsertWithoutPayoutsInput = {
    update: XOR<ExceptionTicketUpdateWithoutPayoutsInput, ExceptionTicketUncheckedUpdateWithoutPayoutsInput>
    create: XOR<ExceptionTicketCreateWithoutPayoutsInput, ExceptionTicketUncheckedCreateWithoutPayoutsInput>
    where?: ExceptionTicketWhereInput
  }

  export type ExceptionTicketUpdateToOneWithWhereWithoutPayoutsInput = {
    where?: ExceptionTicketWhereInput
    data: XOR<ExceptionTicketUpdateWithoutPayoutsInput, ExceptionTicketUncheckedUpdateWithoutPayoutsInput>
  }

  export type ExceptionTicketUpdateWithoutPayoutsInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    waybill?: WaybillSnapshotUpdateOneRequiredWithoutTicketsNestedInput
    scanRecords?: ScanRecordUpdateManyWithoutTicketNestedInput
    approvals?: ApprovalRecordUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketUncheckedUpdateWithoutPayoutsInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUncheckedUpdateManyWithoutTicketNestedInput
    approvals?: ApprovalRecordUncheckedUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUncheckedUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketCreateWithoutInventoryLogsInput = {
    id?: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    waybill: WaybillSnapshotCreateNestedOneWithoutTicketsInput
    scanRecords?: ScanRecordCreateNestedManyWithoutTicketInput
    approvals?: ApprovalRecordCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketUncheckedCreateWithoutInventoryLogsInput = {
    id?: string
    waybillId: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    scanRecords?: ScanRecordUncheckedCreateNestedManyWithoutTicketInput
    approvals?: ApprovalRecordUncheckedCreateNestedManyWithoutTicketInput
    payouts?: PayoutRecordUncheckedCreateNestedManyWithoutTicketInput
  }

  export type ExceptionTicketCreateOrConnectWithoutInventoryLogsInput = {
    where: ExceptionTicketWhereUniqueInput
    create: XOR<ExceptionTicketCreateWithoutInventoryLogsInput, ExceptionTicketUncheckedCreateWithoutInventoryLogsInput>
  }

  export type ExceptionTicketUpsertWithoutInventoryLogsInput = {
    update: XOR<ExceptionTicketUpdateWithoutInventoryLogsInput, ExceptionTicketUncheckedUpdateWithoutInventoryLogsInput>
    create: XOR<ExceptionTicketCreateWithoutInventoryLogsInput, ExceptionTicketUncheckedCreateWithoutInventoryLogsInput>
    where?: ExceptionTicketWhereInput
  }

  export type ExceptionTicketUpdateToOneWithWhereWithoutInventoryLogsInput = {
    where?: ExceptionTicketWhereInput
    data: XOR<ExceptionTicketUpdateWithoutInventoryLogsInput, ExceptionTicketUncheckedUpdateWithoutInventoryLogsInput>
  }

  export type ExceptionTicketUpdateWithoutInventoryLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    waybill?: WaybillSnapshotUpdateOneRequiredWithoutTicketsNestedInput
    scanRecords?: ScanRecordUpdateManyWithoutTicketNestedInput
    approvals?: ApprovalRecordUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketUncheckedUpdateWithoutInventoryLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUncheckedUpdateManyWithoutTicketNestedInput
    approvals?: ApprovalRecordUncheckedUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUncheckedUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketCreateManyWaybillInput = {
    id?: string
    source: string
    type: string
    status?: string
    submitter: string
    submitTime?: Date | string
    resubmitCount?: number
    version?: number
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ScanRecordCreateManyWaybillInput = {
    id?: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    ruleId?: string | null
    ticketId?: string | null
    remark?: string | null
  }

  export type ExceptionTicketUpdateWithoutWaybillInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUpdateManyWithoutTicketNestedInput
    approvals?: ApprovalRecordUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketUncheckedUpdateWithoutWaybillInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    scanRecords?: ScanRecordUncheckedUpdateManyWithoutTicketNestedInput
    approvals?: ApprovalRecordUncheckedUpdateManyWithoutTicketNestedInput
    payouts?: PayoutRecordUncheckedUpdateManyWithoutTicketNestedInput
    inventoryLogs?: InventoryRecordUncheckedUpdateManyWithoutTicketNestedInput
  }

  export type ExceptionTicketUncheckedUpdateManyWithoutWaybillInput = {
    id?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    submitter?: StringFieldUpdateOperationsInput | string
    submitTime?: DateTimeFieldUpdateOperationsInput | Date | string
    resubmitCount?: IntFieldUpdateOperationsInput | number
    version?: IntFieldUpdateOperationsInput | number
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ScanRecordUpdateWithoutWaybillInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    remark?: NullableStringFieldUpdateOperationsInput | string | null
    ticket?: ExceptionTicketUpdateOneWithoutScanRecordsNestedInput
    rule?: QcRuleUpdateOneWithoutScanRecordsNestedInput
  }

  export type ScanRecordUncheckedUpdateWithoutWaybillInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    ticketId?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ScanRecordUncheckedUpdateManyWithoutWaybillInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    ticketId?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ScanRecordCreateManyRuleInput = {
    id?: string
    waybillId: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    ticketId?: string | null
    remark?: string | null
  }

  export type ScanRecordUpdateWithoutRuleInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    remark?: NullableStringFieldUpdateOperationsInput | string | null
    waybill?: WaybillSnapshotUpdateOneRequiredWithoutScanRecordsNestedInput
    ticket?: ExceptionTicketUpdateOneWithoutScanRecordsNestedInput
  }

  export type ScanRecordUncheckedUpdateWithoutRuleInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    ticketId?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ScanRecordUncheckedUpdateManyWithoutRuleInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    ticketId?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ScanRecordCreateManyTicketInput = {
    id?: string
    waybillId: string
    skuCode: string
    skuName: string
    quantity?: number
    operator: string
    scanTime?: Date | string
    result: string
    qcStatus?: string
    ruleId?: string | null
    remark?: string | null
  }

  export type ApprovalRecordCreateManyTicketInput = {
    id?: string
    approver: string
    level: number
    opinion?: string | null
    result: string
    actionTime?: Date | string
  }

  export type PayoutRecordCreateManyTicketInput = {
    id?: string
    direction: string
    amount: Decimal | DecimalJsLike | number | string
    status?: string
    accountingMethod?: string | null
    createdAt?: Date | string
  }

  export type InventoryRecordCreateManyTicketInput = {
    id?: string
    skuCode: string
    changeQty: number
    type: string
    createdAt?: Date | string
  }

  export type ScanRecordUpdateWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    remark?: NullableStringFieldUpdateOperationsInput | string | null
    waybill?: WaybillSnapshotUpdateOneRequiredWithoutScanRecordsNestedInput
    rule?: QcRuleUpdateOneWithoutScanRecordsNestedInput
  }

  export type ScanRecordUncheckedUpdateWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ScanRecordUncheckedUpdateManyWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    waybillId?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    skuName?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    operator?: StringFieldUpdateOperationsInput | string
    scanTime?: DateTimeFieldUpdateOperationsInput | Date | string
    result?: StringFieldUpdateOperationsInput | string
    qcStatus?: StringFieldUpdateOperationsInput | string
    ruleId?: NullableStringFieldUpdateOperationsInput | string | null
    remark?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ApprovalRecordUpdateWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    approver?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    opinion?: NullableStringFieldUpdateOperationsInput | string | null
    result?: StringFieldUpdateOperationsInput | string
    actionTime?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApprovalRecordUncheckedUpdateWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    approver?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    opinion?: NullableStringFieldUpdateOperationsInput | string | null
    result?: StringFieldUpdateOperationsInput | string
    actionTime?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ApprovalRecordUncheckedUpdateManyWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    approver?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    opinion?: NullableStringFieldUpdateOperationsInput | string | null
    result?: StringFieldUpdateOperationsInput | string
    actionTime?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordUpdateWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    direction?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    accountingMethod?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordUncheckedUpdateWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    direction?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    accountingMethod?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PayoutRecordUncheckedUpdateManyWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    direction?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    status?: StringFieldUpdateOperationsInput | string
    accountingMethod?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryRecordUpdateWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    changeQty?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryRecordUncheckedUpdateWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    changeQty?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryRecordUncheckedUpdateManyWithoutTicketInput = {
    id?: StringFieldUpdateOperationsInput | string
    skuCode?: StringFieldUpdateOperationsInput | string
    changeQty?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use WaybillSnapshotCountOutputTypeDefaultArgs instead
     */
    export type WaybillSnapshotCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WaybillSnapshotCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use QcRuleCountOutputTypeDefaultArgs instead
     */
    export type QcRuleCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = QcRuleCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ExceptionTicketCountOutputTypeDefaultArgs instead
     */
    export type ExceptionTicketCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ExceptionTicketCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WaybillDefaultArgs instead
     */
    export type WaybillArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WaybillDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MappingRuleDefaultArgs instead
     */
    export type MappingRuleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MappingRuleDefaultArgs<ExtArgs>
    /**
     * @deprecated Use WaybillSnapshotDefaultArgs instead
     */
    export type WaybillSnapshotArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = WaybillSnapshotDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ScanRecordDefaultArgs instead
     */
    export type ScanRecordArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ScanRecordDefaultArgs<ExtArgs>
    /**
     * @deprecated Use QcRuleDefaultArgs instead
     */
    export type QcRuleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = QcRuleDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ExceptionTicketDefaultArgs instead
     */
    export type ExceptionTicketArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ExceptionTicketDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ApprovalRecordDefaultArgs instead
     */
    export type ApprovalRecordArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ApprovalRecordDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PayoutRecordDefaultArgs instead
     */
    export type PayoutRecordArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PayoutRecordDefaultArgs<ExtArgs>
    /**
     * @deprecated Use InventoryRecordDefaultArgs instead
     */
    export type InventoryRecordArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = InventoryRecordDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ApiSyncLogDefaultArgs instead
     */
    export type ApiSyncLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ApiSyncLogDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}